import Testing
@testable import WorkBoard

@Suite("Zoom")
struct ContentZoomTests {
    @Test("Ampliar y reducir avanzan un 10 %")
    func stepsByTenPercent() {
        #expect(isClose(ContentZoom.stepped(1, by: ContentZoom.commandStep), 1.1))
        #expect(isClose(ContentZoom.stepped(1, by: -ContentZoom.commandStep), 0.9))
    }

    @Test("No se sale del 75 % al 150 %")
    func staysInRange() {
        #expect(ContentZoom.stepped(1.45, by: ContentZoom.commandStep) == 1.5)
        #expect(ContentZoom.stepped(0.8, by: -ContentZoom.commandStep) == 0.75)
    }

    @Test("El resultado cae en un paso del deslizador")
    func roundsToSliderSteps() {
        #expect(isClose(ContentZoom.stepped(1.03, by: ContentZoom.commandStep), 1.15))
    }

    @Test("Cada zona guarda su propio valor")
    func separateStorage() {
        #expect(ContentZoom.home.storageKey != ContentZoom.board.storageKey)
    }

    private func isClose(_ a: Double, _ b: Double) -> Bool {
        abs(a - b) < 0.0001
    }
}
