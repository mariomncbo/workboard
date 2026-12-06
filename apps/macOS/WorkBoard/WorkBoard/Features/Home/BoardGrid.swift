import SwiftUI

/// Grid of board cards, with "Crear tablero" as the last tile. The cards follow the Home
/// zoom of Settings: larger cards fit fewer to a row.
struct BoardGrid: View {
    let boards: [Board]
    let summary: (Board) -> BoardSummary
    let onOpen: (Board) -> Void
    let onToggleFavorite: (Board) -> Void
    let onShowSettings: (Board) -> Void
    let onDelete: (Board) -> Void
    let onCreate: () -> Void

    @AppStorage(ContentZoom.home.storageKey) private var zoom = ContentZoom.actualSize

    private var columns: [GridItem] {
        [GridItem(.adaptive(minimum: 220 * zoom, maximum: 360 * zoom), spacing: Spacing.s5, alignment: .top)]
    }

    var body: some View {
        LazyVGrid(columns: columns, alignment: .leading, spacing: Spacing.s5) {
            ForEach(boards) { board in
                BoardCard(
                    board: board,
                    summary: summary(board),
                    onOpen: { onOpen(board) },
                    onToggleFavorite: { onToggleFavorite(board) },
                    onShowSettings: { onShowSettings(board) },
                    onDelete: { onDelete(board) }
                )
                .zoomed(zoom)
            }
            CreateBoardCard(action: onCreate)
                .zoomed(zoom)
        }
    }
}
