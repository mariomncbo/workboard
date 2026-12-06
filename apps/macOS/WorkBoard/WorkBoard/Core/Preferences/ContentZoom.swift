import Foundation

/// Where the zoom applies. Each one keeps its own value on this Mac.
enum ContentZoom: String, CaseIterable {
    /// The board cards in Home.
    case home
    /// The lists and tasks inside a board.
    case board

    /// `UserDefaults` key, for `@AppStorage`.
    var storageKey: String {
        "contentZoom.\(rawValue)"
    }

    static let actualSize = 1.0
    static let range = 0.75...1.5
    /// Step of the slider in Settings.
    static let step = 0.05
    /// Step of "Ampliar" (⌘+) and "Reducir" (⌘−).
    static let commandStep = 0.1

    /// The next value of "Ampliar" or "Reducir": rounded to the slider's steps and kept in range.
    static func stepped(_ zoom: Double, by delta: Double) -> Double {
        let value = ((zoom + delta) / step).rounded() * step
        return min(max(value, range.lowerBound), range.upperBound)
    }

    static func isActualSize(_ zoom: Double) -> Bool {
        abs(zoom - actualSize) < step / 2
    }
}
