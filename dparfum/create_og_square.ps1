Add-Type -AssemblyName System.Drawing
$width = 500
$height = 500
$bmp = New-Object System.Drawing.Bitmap $width, $height
$graphics = [System.Drawing.Graphics]::FromImage($bmp)
$graphics.Clear([System.Drawing.ColorTranslator]::FromHtml("#0f172a"))

$logo = [System.Drawing.Image]::FromFile("C:\Users\thiag\OneDrive\Área de Trabalho\Digital Objetiva V7\link-bio\img\logo.png")

$ratioX = 400.0 / $logo.Width
$ratioY = 400.0 / $logo.Height
$ratio = [math]::Min($ratioX, $ratioY)
$newWidth = [int]($logo.Width * $ratio)
$newHeight = [int]($logo.Height * $ratio)
$posX = [int](($width - $newWidth) / 2)
$posY = [int](($height - $newHeight) / 2)

$graphics.DrawImage($logo, $posX, $posY, $newWidth, $newHeight)
$bmp.Save("C:\Users\thiag\OneDrive\Área de Trabalho\Digital Objetiva V7\link-bio\img\og-image-square.jpg", [System.Drawing.Imaging.ImageFormat]::Jpeg)

$graphics.Dispose()
$logo.Dispose()
$bmp.Dispose()
