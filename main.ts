input.onButtonPressed(Button.A, function () {
    groveKeypad12ch.clear()
})
groveKeypad12ch.config(SerialPin.P0, SerialPin.P1)
basic.forever(function () {
    basic.showNumber(groveKeypad12ch.lireClavier())
})
