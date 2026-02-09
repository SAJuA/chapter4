<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use DOMDocument;
use DOMXPath;

class ScraperController extends Controller
{
    public function scrape(Request $request)
    {   
        $request->validate([
            'url' => 'required|url'
        ]);

        $url = $request->input('url');
        $products = [];

        try {
            // 1. Fetch the HTML content
            // Note: Some sites may block automated requests. In production, you might need a headless browser service.
            $response = Http::withHeaders([
                'User-Agent' => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            ])->get($url);

            if ($response->failed()) {
                return response()->json(['error' => 'Failed to fetch URL: ' . $response->status()], 400);
            }
            
            $html = $response->body();

            // 2. Parse HTML
            libxml_use_internal_errors(true); // Suppress HTML5 parsing warnings
            $dom = new DOMDocument();
            $dom->loadHTML($html);
            libxml_clear_errors();
            
            $xpath = new DOMXPath($dom);

            // 3. Extract Products using Schema.org JSON-LD (Standard for Ecommerce)
            // This looks for <script type="application/ld+json"> blocks containing "Product" entities
            $scripts = $xpath->query('//script[@type="application/ld+json"]');
            
            foreach ($scripts as $script) {
                $json = json_decode($script->nodeValue, true);
                if (!$json) continue;

                // Normalize data (some sites return a graph array, others a single object)
                $dataItems = isset($json['@graph']) ? $json['@graph'] : (isset($json['@type']) ? [$json] : []);
                if (empty($dataItems) && is_array($json)) $dataItems = $json; // Handle array root

                foreach ($dataItems as $item) {
                    if (isset($item['@type']) && $item['@type'] === 'Product') {
                        // Extract details safely
                        $price = $item['offers']['price'] ?? ($item['offers'][0]['price'] ?? 'N/A');
                        $currency = $item['offers']['priceCurrency'] ?? ($item['offers'][0]['priceCurrency'] ?? 'USD');
                        $image = is_array($item['image']) ? ($item['image'][0] ?? '') : ($item['image'] ?? '');
                        
                        $products[] = [
                            'name' => $item['name'] ?? 'Unknown Product',
                            'description' => substr($item['description'] ?? '', 0, 200), // Truncate description
                            'price' => $price,
                            'currency' => $currency,
                            'image_url' => $image,
                            'url' => $item['url'] ?? $url
                        ];
                    }
                }
            }

            if (empty($products)) {
                return response()->json(['message' => 'No structured product data found on this page. Try a category page or a site with Schema.org markup.'], 404);
            }

            // 4. Generate and Stream CSV
            $filename = 'products_' . date('Y-m-d_H-i-s') . '.csv';
            
            return response()->streamDownload(function() use ($products) {
                $file = fopen('php://output', 'w');
                fputcsv($file, ['Name', 'Description', 'Price', 'Currency', 'Image URL', 'Product URL']);

                foreach ($products as $product) {
                    fputcsv($file, $product);
                }
                fclose($file);
            }, $filename, [
                'Content-Type' => 'text/csv',
            ]);

        } catch (\Exception $e) {
            return response()->json(['error' => 'Scraping failed: ' . $e->getMessage()], 500);
        }
    }
}