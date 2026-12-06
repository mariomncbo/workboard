import SwiftUI

/// The app's menu bar: File (new board, new list), Edit (search), Board and View
/// (Notes, Planner and zoom), with the shortcuts of the design system. ⌘, (Settings) and
/// ⌘Z (undo) come from the system.
struct WorkBoardCommands: Commands {
    @FocusedValue(\.workspaceCommand) private var command
    @FocusedValue(\.workspaceMenuState) private var state
    @AppStorage(ContentZoom.home.storageKey) private var homeZoom = ContentZoom.actualSize
    @AppStorage(ContentZoom.board.storageKey) private var boardZoom = ContentZoom.actualSize

    var body: some Commands {
        // Replaces "New Window": WorkBoard works in a single window.
        CommandGroup(replacing: .newItem) {
            Button("Nuevo tablero…") { send(.createBoard) }
                .keyboardShortcut("n")
                .disabled(state?.isHome != true)
            Button("Nueva lista…") { send(.addList) }
                .keyboardShortcut("n", modifiers: [.command, .shift])
                .disabled(state?.isBoard != true)
        }

        CommandGroup(replacing: .textEditing) {
            Button("Buscar tableros") { send(.findBoards) }
                .keyboardShortcut("f")
                .disabled(state?.isHome != true)
        }

        CommandMenu("Tablero") {
            Button(state?.isFavoriteBoard == true ? "Quitar de favoritos" : "Añadir a favoritos") {
                send(.toggleFavorite)
            }
            .keyboardShortcut("d")
            .disabled(state?.isBoard != true)

            Button("Configuración del tablero…") { send(.showBoardSettings) }
                .keyboardShortcut("i")
                .disabled(state?.isBoard != true)

            Divider()

            Button("Volver a Inicio") { send(.goHome) }
                .disabled(state?.isBoard != true)

            Divider()

            Button("Eliminar tablero…") { send(.deleteBoard) }
                .keyboardShortcut(.delete)
                .disabled(state?.isBoard != true)
        }

        CommandGroup(before: .toolbar) {
            Toggle("Notas", isOn: panelBinding(.notes))
                .keyboardShortcut("1", modifiers: [.command, .option])
                .disabled(state?.isBoard != true)
            Toggle("Planificador", isOn: panelBinding(.planner))
                .keyboardShortcut("2", modifiers: [.command, .option])
                .disabled(state?.isBoard != true)
            Divider()

            // The zoom of the screen that is showing: Home or the board. Also in Settings.
            Button("Ampliar") { setZoom { ContentZoom.stepped($0, by: ContentZoom.commandStep) } }
                .keyboardShortcut("+")
                .disabled(zoom.map { $0.wrappedValue >= ContentZoom.range.upperBound } ?? true)
            Button("Reducir") { setZoom { ContentZoom.stepped($0, by: -ContentZoom.commandStep) } }
                .keyboardShortcut("-")
                .disabled(zoom.map { $0.wrappedValue <= ContentZoom.range.lowerBound } ?? true)
            Button("Tamaño real") { setZoom { _ in ContentZoom.actualSize } }
                .keyboardShortcut("0")
                .disabled(zoom.map { ContentZoom.isActualSize($0.wrappedValue) } ?? true)
            Divider()
        }
    }

    /// The zoom of the screen that is showing, or `nil` when no screen is (Settings window).
    private var zoom: Binding<Double>? {
        switch state?.screen {
        case .home: $homeZoom
        case .board: $boardZoom
        case nil: nil
        }
    }

    private func setZoom(_ newValue: (Double) -> Double) {
        guard let zoom else { return }
        zoom.wrappedValue = newValue(zoom.wrappedValue)
    }

    private func send(_ newCommand: WorkspaceCommand) {
        command?.wrappedValue = newCommand
    }

    /// Checked when the panel is open; choosing it opens or closes the panel.
    private func panelBinding(_ panel: BoardPanel) -> Binding<Bool> {
        Binding {
            state?.openPanel == panel
        } set: { _ in
            send(.togglePanel(panel))
        }
    }
}
