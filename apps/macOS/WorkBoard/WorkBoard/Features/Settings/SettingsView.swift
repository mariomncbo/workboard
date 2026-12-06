import SwiftUI

/// The app's Settings window (⌘,): zoom of the boards in Home and of the content of a board.
struct SettingsView: View {
    var body: some View {
        Form {
            Section {
                ZoomSettingRow(title: "Tableros en Inicio", zoom: .home)
                ZoomSettingRow(title: "Dentro de un tablero", zoom: .board)
            } header: {
                Text("Zoom")
            } footer: {
                Text("También puedes usar ⌘+, ⌘− y ⌘0 en la pantalla en la que estés.")
                    .font(.callout)
                    .foregroundStyle(Color.textSecondary)
            }
        }
        .formStyle(.grouped)
        .scrollDisabled(true)
        .scrollContentBackground(.hidden)
        .frame(width: 520)
        .fixedSize(horizontal: false, vertical: true)
        .background(Color.bgPage)
        .preferredColorScheme(.dark)
    }
}

/// A zoom slider from 75 % to 150 %, with its value and "Restablecer".
private struct ZoomSettingRow: View {
    let title: LocalizedStringKey
    @AppStorage private var value: Double

    init(title: LocalizedStringKey, zoom: ContentZoom) {
        self.title = title
        _value = AppStorage(wrappedValue: ContentZoom.actualSize, zoom.storageKey)
    }

    var body: some View {
        LabeledContent(title) {
            HStack(spacing: Spacing.s2) {
                Slider(value: $value, in: ContentZoom.range, step: ContentZoom.step) {
                    Text(title)
                } minimumValueLabel: {
                    Image(systemName: "minus.magnifyingglass")
                        .accessibilityLabel("Reducir")
                } maximumValueLabel: {
                    Image(systemName: "plus.magnifyingglass")
                        .accessibilityLabel("Ampliar")
                }
                .labelsHidden()
                .frame(width: 200)

                Text(value, format: .percent.precision(.fractionLength(0)))
                    .monospacedDigit()
                    .foregroundStyle(Color.textSecondary)
                    .frame(width: 48, alignment: .trailing)

                Button("Restablecer") {
                    value = ContentZoom.actualSize
                }
                .disabled(ContentZoom.isActualSize(value))
            }
        }
    }
}
