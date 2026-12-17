import AppKit

// Regenerate the share artwork on macOS: swift scripts/generate-og.swift
let W = 1200, H = 630
let canvas = NSRect(x: 0, y: 0, width: W, height: H)
let bitmap = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: W, pixelsHigh: H,
                               bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
                               colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
let context = NSGraphicsContext(bitmapImageRep: bitmap)!
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = context
context.imageInterpolation = .high

func color(_ hex: UInt32, _ alpha: CGFloat = 1) -> NSColor {
    NSColor(srgbRed: CGFloat((hex >> 16) & 255) / 255,
            green: CGFloat((hex >> 8) & 255) / 255,
            blue: CGFloat(hex & 255) / 255, alpha: alpha)
}
func rounded(_ rect: NSRect, _ radius: CGFloat, _ fill: NSColor) {
    fill.setFill()
    NSBezierPath(roundedRect: rect, xRadius: radius, yRadius: radius).fill()
}
func text(_ value: String, x: CGFloat, y: CGFloat, font: String, size: CGFloat, fill: NSColor, kern: CGFloat = 0) {
    let face = NSFont(name: font, size: size) ?? NSFont.systemFont(ofSize: size)
    (value as NSString).draw(at: NSPoint(x: x, y: y), withAttributes: [
        .font: face, .foregroundColor: fill, .kern: kern
    ])
}
func sparkle(_ x: CGFloat, _ y: CGFloat, _ r: CGFloat, _ fill: NSColor) {
    let p = NSBezierPath()
    p.move(to: NSPoint(x: x, y: y+r))
    p.line(to: NSPoint(x: x+r*0.23, y: y+r*0.23))
    p.line(to: NSPoint(x: x+r, y: y))
    p.line(to: NSPoint(x: x+r*0.23, y: y-r*0.23))
    p.line(to: NSPoint(x: x, y: y-r))
    p.line(to: NSPoint(x: x-r*0.23, y: y-r*0.23))
    p.line(to: NSPoint(x: x-r, y: y))
    p.line(to: NSPoint(x: x-r*0.23, y: y+r*0.23))
    p.close()
    fill.setFill(); p.fill()
}

NSGradient(starting: color(0x36213F), ending: color(0x855C85))!.draw(in: canvas, angle: 20)
NSGraphicsContext.saveGraphicsState()
for (rect, opacity) in [(NSRect(x: 630,y: -225,width: 750,height: 750),0.10), (NSRect(x: 674,y: -181,width: 662,height: 662),0.13), (NSRect(x: 718,y: -137,width: 574,height: 574),0.12)] {
    let ring = NSBezierPath(ovalIn: rect)
    ring.lineWidth = 2
    color(0xFDE6F3, CGFloat(opacity)).setStroke()
    ring.stroke()
}
NSGraphicsContext.restoreGraphicsState()

let cream = color(0xFFF8EF)
let pink = color(0xF8D0DF)
rounded(NSRect(x: 72,y: 480,width: 208,height: 49), 24, color(0xF9D4E5,0.12))
sparkle(98, 504, 10, pink)
text("HEY YANN", x: 120, y: 491, font: "Arial-BoldMT", size: 22, fill: pink, kern: 2.3)
text("You own", x: 72, y: 359, font: "Georgia-Bold", size: 82, fill: cream)
text("the mic.", x: 72, y: 258, font: "Georgia-Bold", size: 94, fill: cream)
text("I write the code.", x: 75, y: 165, font: "Georgia-Italic", size: 58, fill: pink)
let line = NSBezierPath()
line.move(to: NSPoint(x: 76,y: 137)); line.line(to: NSPoint(x: 590,y: 137))
color(0xE4B9CC,0.45).setStroke(); line.lineWidth = 1.5; line.stroke()
text("A little universe, made by Mahak.", x: 76, y: 89, font: "ArialMT", size: 26, fill: cream)

let frame = NSRect(x: 758, y: 70, width: 366, height: 484)
NSGraphicsContext.saveGraphicsState()
let shadow = NSShadow()
shadow.shadowColor = color(0x1C1021, 0.48)
shadow.shadowBlurRadius = 30
shadow.shadowOffset = NSSize(width: 0, height: -13)
shadow.set()
rounded(frame, 27, cream)
NSGraphicsContext.restoreGraphicsState()

let portrait = NSRect(x: 772,y: 130,width: 338,height: 410)
let source = NSImage(contentsOfFile: "public/images/yann-7-1100.jpg")!
let ratio = portrait.width / portrait.height
let cropWidth = min(source.size.width, source.size.height * ratio)
let cropHeight = min(source.size.height, source.size.width / ratio)
let crop = NSRect(x: (source.size.width-cropWidth)/2,y: (source.size.height-cropHeight)/2,width: cropWidth,height: cropHeight)
NSGraphicsContext.saveGraphicsState()
NSBezierPath(roundedRect: portrait, xRadius: 18, yRadius: 18).addClip()
source.draw(in: portrait, from: crop, operation: .sourceOver, fraction: 1, respectFlipped: false, hints: nil)
NSGraphicsContext.restoreGraphicsState()
text("THE MAIN CHARACTER", x: 795, y: 88, font: "Arial-BoldMT", size: 19, fill: color(0x5E3D65), kern: 1.1)
rounded(NSRect(x: 875,y: 537,width: 132,height: 30), 4, color(0xF8CEE2,0.92))
sparkle(1132, 560, 21, pink)
sparkle(725, 525, 13, color(0xFBDDEA,0.65))
sparkle(1140, 92, 11, color(0xFBDDEA,0.75))

context.flushGraphics()
NSGraphicsContext.restoreGraphicsState()
let jpg = bitmap.representation(using: .jpeg, properties: [.compressionFactor: 0.9])!
try jpg.write(to: URL(fileURLWithPath: "public/og-yann.jpg"))
