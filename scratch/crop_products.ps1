Add-Type -AssemblyName System.Drawing

$imgFile = 'C:\Users\Feehi\.gemini\antigravity\brain\4a67690b-d2d8-48ce-82f9-14f14f1e374b\.user_uploaded\media_1794023165258_2b940b22.jpg'
$bmp = [System.Drawing.Bitmap]::new($imgFile)

$outDir = 'c:\Users\Feehi\Desktop\LAB AID\src\assets\products'
if (-not (Test-Path $outDir)) {
    New-Item -ItemType Directory -Path $outDir -Force | Out-Null
}

# The 4 product images:
# Card 1 image (Centrifuge): x: 130 to 285, y: 405 to 500
# Card 2 image (Spectrophotometer): x: 330 to 485, y: 405 to 500
# Card 3 image (Micropipettes): x: 535 to 680, y: 405 to 500
# Card 4 image (Stirrer): x: 735 to 885, y: 405 to 500

$productCards = @(
    @{ Name = 'centrifuge';        Rect = [System.Drawing.Rectangle]::new(140, 400, 140, 98) },
    @{ Name = 'spectrophotometer'; Rect = [System.Drawing.Rectangle]::new(330, 405, 150, 95) },
    @{ Name = 'micropipette';      Rect = [System.Drawing.Rectangle]::new(545, 400, 125, 100) },
    @{ Name = 'stirrer';           Rect = [System.Drawing.Rectangle]::new(740, 400, 140, 100) }
)

foreach ($p in $productCards) {
    $cropped = $bmp.Clone($p.Rect, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $savePath = Join-Path $outDir "$($p.Name).png"
    $cropped.Save($savePath, [System.Drawing.Imaging.ImageFormat]::Png)
    Write-Host "Saved: $savePath ($($p.Rect.Width)x$($p.Rect.Height))"
    $cropped.Dispose()
}

# 3 thumbnails on the left:
# Thumb 1: x: 108, y: 160, w: 45, h: 45
# Thumb 2: x: 108, y: 215, w: 45, h: 45
# Thumb 3: x: 108, y: 270, w: 45, h: 45

$thumbs = @(
    @{ Name = 'thumb-1'; Rect = [System.Drawing.Rectangle]::new(108, 160, 45, 45) },
    @{ Name = 'thumb-2'; Rect = [System.Drawing.Rectangle]::new(108, 215, 45, 45) },
    @{ Name = 'thumb-3'; Rect = [System.Drawing.Rectangle]::new(108, 270, 45, 45) }
)

foreach ($t in $thumbs) {
    $cropped = $bmp.Clone($t.Rect, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $savePath = Join-Path $outDir "$($t.Name).png"
    $cropped.Save($savePath, [System.Drawing.Imaging.ImageFormat]::Png)
    Write-Host "Saved: $savePath ($($t.Rect.Width)x$($t.Rect.Height))"
    $cropped.Dispose()
}

$bmp.Dispose()

