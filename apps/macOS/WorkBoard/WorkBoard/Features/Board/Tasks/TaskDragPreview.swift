import SwiftUI

/// What follows the pointer while dragging a task: the card, slightly tilted and lifted.
struct TaskDragPreview: View {
    let task: BoardTask
    let listStyle: BoardListStyle

    /// The board zoom, so the card keeps its size when it is picked up.
    @AppStorage(ContentZoom.board.storageKey) private var zoom = ContentZoom.actualSize

    var body: some View {
        TaskCardFace(task: task, listStyle: listStyle)
            .frame(width: BoardListView.width - Spacing.s2 * 2)
            .zoomed(zoom)
            .rotationEffect(.degrees(-1.5))
            .elevation(.lift)
            .padding(Spacing.s3)
    }
}
