<?php

namespace App\Filament\Pages;

use App\Models\Product;
use Filament\Pages\Page;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Concerns\InteractsWithForms;
use Filament\Forms\Contracts\HasForms;
use Filament\Schemas\Schema;
use Filament\Notifications\Notification;
use Illuminate\Support\Facades\Http;
use DOMDocument;
use DOMXPath;

class Scraper extends Page implements HasForms
{
    use InteractsWithForms;

    protected static \BackedEnum|string|null $navigationIcon = 'heroicon-o-globe-alt';
    protected static ?string $navigationLabel = 'Product Scraper';
    protected static ?string $title = 'Product Scraper';

    protected string $view = 'filament.pages.scraper';

    public ?array $data = [];
    public array $products = [];

    public function mount(): void
    {
        $this->form->fill();
    }

    public function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('url')
                    ->label('Website URL')
                    ->placeholder('https://example.com/category/products')
                    ->url()
                    ->required(),
            ])
            ->statePath('data');
    }

    public function scrape(): void
    {
        $data = $this->form->getState();
        $url = $data['url'];
        
        $this->products = [];

        try {
            $response = Http::withHeaders([
                'User-Agent' => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            ])->get($url);

            if ($response->failed()) {
                Notification::make()->title('Failed to fetch URL')->danger()->send();
                return;
            }

            $contentType = $response->header('Content-Type');
            
            if (str_contains($contentType, 'application/json')) {
                $json = $response->json();
                // Handle DummyJSON structure (products array) or generic API (data/items)
                $items = $json['products'] ?? ($json['data'] ?? ($json['items'] ?? []));
                
                if (empty($items) && is_array($json) && array_keys($json) === range(0, count($json) - 1)) {
                     $items = $json;
                }

                foreach ($items as $item) {
                    $this->products[] = [
                        'name' => $item['title'] ?? ($item['name'] ?? 'Unknown Product'),
                        'description' => substr($item['description'] ?? '', 0, 200),
                        'price' => $item['price'] ?? 0,
                        'image_url' => $item['thumbnail'] ?? ($item['image'] ?? ''),
                        'category' => $item['category'] ?? 'Scraped',
                        'stock' => $item['stock'] ?? 10,
                    ];
                }
            } else {
                $html = $response->body();
                
                libxml_use_internal_errors(true);
                $dom = new DOMDocument();
                $dom->loadHTML($html);
                libxml_clear_errors();
                
                $xpath = new DOMXPath($dom);
                $scripts = $xpath->query('//script[@type="application/ld+json"]');
                
                foreach ($scripts as $script) {
                    $json = json_decode($script->nodeValue, true);
                    if (!$json) continue;

                    $dataItems = isset($json['@graph']) ? $json['@graph'] : (isset($json['@type']) ? [$json] : []);
                    if (empty($dataItems) && is_array($json)) $dataItems = $json;

                    foreach ($dataItems as $item) {
                        if (isset($item['@type']) && $item['@type'] === 'Product') {
                            $price = $item['offers']['price'] ?? ($item['offers'][0]['price'] ?? 0);
                            $image = is_array($item['image']) ? ($item['image'][0] ?? '') : ($item['image'] ?? '');
                            
                            $this->products[] = [
                                'name' => $item['name'] ?? 'Unknown Product',
                                'description' => substr($item['description'] ?? '', 0, 200),
                                'price' => $price,
                                'image_url' => $image,
                                'category' => 'Scraped', // Default category since we can't easily detect it
                                'stock' => 10, // Default stock
                            ];
                        }
                    }
                }
            }

            if (empty($this->products)) {
                Notification::make()->title('No products found on this page')->warning()->send();
            } else {
                Notification::make()->title('Found ' . count($this->products) . ' products')->success()->send();
            }

        } catch (\Exception $e) {
            Notification::make()->title('Error: ' . $e->getMessage())->danger()->send();
        }
    }

    public function import(): void
    {
        if (empty($this->products)) {
            return;
        }

        $count = 0;
        foreach ($this->products as $productData) {
            // Sanitize price to float
            $price = (float) filter_var($productData['price'], FILTER_SANITIZE_NUMBER_FLOAT, FILTER_FLAG_ALLOW_FRACTION);
            
            Product::create([
                'name' => $productData['name'],
                'description' => $productData['description'],
                'price' => $price > 0 ? $price : 0,
                'image_url' => $productData['image_url'],
                'category' => $productData['category'],
                'stock' => $productData['stock'],
            ]);
            $count++;
        }

        $this->products = []; // Clear list after import
        Notification::make()->title("Successfully imported $count products")->success()->send();
    }

    public function downloadCsv()
    {
        if (empty($this->products)) {
            Notification::make()->title('No products to download')->warning()->send();
            return;
        }

        $headers = ['Name', 'Description', 'Price', 'Image URL', 'Category', 'Stock'];
        
        return response()->streamDownload(function () use ($headers) {
            $file = fopen('php://output', 'w');
            fputcsv($file, $headers);
            foreach ($this->products as $product) {
                fputcsv($file, [
                    $product['name'],
                    $product['description'],
                    $product['price'],
                    $product['image_url'],
                    $product['category'],
                    $product['stock']
                ]);
            }
            fclose($file);
        }, 'products-' . date('Y-m-d-H-i-s') . '.csv');
    }

    public function downloadXlsx()
    {
        if (empty($this->products)) {
            Notification::make()->title('No products to download')->warning()->send();
            return;
        }

        // Generating an HTML table saved as .xls is a simple way to export to Excel without libraries
        $content = '<html xmlns:x="urn:schemas-microsoft-com:office:excel">';
        $content .= '<head><meta http-equiv="content-type" content="text/plain; charset=UTF-8"/></head><body>';
        $content .= '<table><thead><tr>';
        $headers = ['Name', 'Description', 'Price', 'Image URL', 'Category', 'Stock'];
        foreach ($headers as $header) {
            $content .= '<th>' . $header . '</th>';
        }
        $content .= '</tr></thead><tbody>';
        
        foreach ($this->products as $product) {
            $content .= '<tr>';
            $content .= '<td>' . htmlspecialchars($product['name']) . '</td>';
            $content .= '<td>' . htmlspecialchars($product['description']) . '</td>';
            $content .= '<td>' . htmlspecialchars($product['price']) . '</td>';
            $content .= '<td>' . htmlspecialchars($product['image_url']) . '</td>';
            $content .= '<td>' . htmlspecialchars($product['category']) . '</td>';
            $content .= '<td>' . htmlspecialchars($product['stock']) . '</td>';
            $content .= '</tr>';
        }
        $content .= '</tbody></table></body></html>';

        return response()->streamDownload(function () use ($content) {
            echo $content;
        }, 'products-' . date('Y-m-d-H-i-s') . '.xls');
    }
}