input.onButtonPressed(Button.A, function () {
    radio.sendString("Dit is een test")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
basic.forever(function () {
    radio.setGroup(120)
})
