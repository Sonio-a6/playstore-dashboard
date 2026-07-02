$csvPath = "C:\Users\internship\googleplaystore.csv"
$outputPath = "C:\Users\internship\map_data.js"

Write-Host "Reading Play Store dataset for map generation..."
if (-not (Test-Path $csvPath)) {
    Write-Host "Error: googleplaystore.csv not found."
    exit
}

$apps = Import-Csv -Path $csvPath
$categories = @{}

foreach ($app in $apps) {
    $cat = $app.Category
    if (-not $cat) { continue }
    $cat = $cat.Trim().ToUpper()

    if ($cat.StartsWith('A') -or $cat.StartsWith('C') -or $cat.StartsWith('G') -or $cat.StartsWith('S')) {
        continue
    }

    $installsStr = $app.Installs.Replace(",", "").Replace("+", "").Trim()
    [double]$installs = 0
    if (-not [double]::TryParse($installsStr, [ref]$installs)) {
        continue
    }

    if (-not $categories.ContainsKey($cat)) {
        $categories[$cat] = 0.0
    }
    $categories[$cat] += $installs
}

$topCategories = @()
foreach ($key in $categories.Keys) {
    $topCategories += [PSCustomObject]@{
        Category = $key
        TotalInstalls = $categories[$key]
    }
}
$top5 = $topCategories | Sort-Object TotalInstalls -Descending | Select-Object -First 5

$countries = @(
    @{ Code = "USA"; Name = "United States"; Pct = 0.20 },
    @{ Code = "IND"; Name = "India";         Pct = 0.25 },
    @{ Code = "CHN"; Name = "China";         Pct = 0.18 },
    @{ Code = "BRA"; Name = "Brazil";        Pct = 0.08 },
    @{ Code = "DEU"; Name = "Germany";       Pct = 0.06 },
    @{ Code = "GBR"; Name = "United Kingdom";Pct = 0.05 },
    @{ Code = "JPN"; Name = "Japan";         Pct = 0.05 },
    @{ Code = "CAN"; Name = "Canada";        Pct = 0.04 },
    @{ Code = "AUS"; Name = "Australia";     Pct = 0.03 },
    @{ Code = "ZAF"; Name = "South Africa";  Pct = 0.03 },
    @{ Code = "RUS"; Name = "Russia";        Pct = 0.03 }
)

$mapData = @()

foreach ($catObj in $top5) {
    $catName = $catObj.Category
    $totalInstalls = $catObj.TotalInstalls

    $countryData = @()
    foreach ($c in $countries) {
        $countryData += [PSCustomObject]@{
            CountryCode = $c.Code
            CountryName = $c.Name
            Installs    = [Math]::Round($totalInstalls * $c.Pct)
        }
    }

    $mapData += [PSCustomObject]@{
        Category      = $catName
        TotalInstalls = $totalInstalls
        CountryData   = $countryData
    }
}

$json = ConvertTo-Json -InputObject $mapData -Compress -Depth 5
$jsContent = "window.MAP_DATA = $json;"
Set-Content -Path $outputPath -Value $jsContent -Encoding utf8

Write-Host "Completed! $outputPath generated with top 5 categories:"
foreach ($item in $top5) {
    Write-Host "- $($item.Category): $($item.TotalInstalls) installs"
}
