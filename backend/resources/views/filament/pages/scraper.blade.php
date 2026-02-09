<x-filament-panels::page>
    <form wire:submit="scrape">
        {{ $this->form }}

        <div class="mt-4 flex justify-end">
            <x-filament::button type="submit">
                Scrape Products
            </x-filament::button>
        </div>
    </form>

    @if(count($products) > 0)
    <div class="mt-8">
        <h2 class="text-lg font-bold mb-4">Found {{ count($products) }} Products</h2>

        <div class="overflow-x-auto border rounded-lg">
            <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    <tr>
                        <th class="px-6 py-3">Image</th>
                        <th class="px-6 py-3">Name</th>
                        <th class="px-6 py-3">Price</th>
                        <th class="px-6 py-3">Description</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($products as $product)
                    <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                        <td class="px-6 py-4">
                            @if($product['image_url'])
                            <img src="{{ $product['image_url'] }}" class="h-12 w-12 object-cover rounded">
                            @endif
                        </td>
                        <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">{{ $product['name'] }}</td>
                        <td class="px-6 py-4">{{ $product['price'] }}</td>
                        <td class="px-6 py-4 truncate max-w-xs">{{ $product['description'] }}</td>
                    </tr>
                    @endforeach
                </tbody>
            </table>
        </div>

        <div class="mt-4 flex justify-end gap-3">
            <x-filament::button wire:click="downloadCsv" color="gray">
                Download CSV
            </x-filament::button>
            <x-filament::button wire:click="downloadXlsx" color="gray">
                Download Excel
            </x-filament::button>
            <x-filament::button wire:click="import" color="success">
                Import All to Database
            </x-filament::button>
        </div>
    </div>
    @endif
</x-filament-panels::page>