import SwiftUI

/// Shows its content larger or smaller, laid out at that size: the content gets the space
/// divided by `scale`, is drawn scaled from its top leading corner, and takes up its size
/// multiplied by `scale`. Text, spacing and hit areas scale together.
private struct ZoomLayout: Layout {
    let scale: Double

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        guard let content = subviews.first else { return .zero }
        let size = content.sizeThatFits(
            ProposedViewSize(width: proposal.width.map { $0 / scale }, height: proposal.height.map { $0 / scale })
        )
        return CGSize(width: size.width * scale, height: size.height * scale)
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        subviews.first?.place(
            at: bounds.origin,
            anchor: .topLeading,
            proposal: ProposedViewSize(width: bounds.width / scale, height: bounds.height / scale)
        )
    }
}

extension View {
    /// Shows the view at `scale` (1 is the actual size), laid out at that size.
    func zoomed(_ scale: Double) -> some View {
        ZoomLayout(scale: scale) {
            scaleEffect(scale, anchor: .topLeading)
        }
    }
}
