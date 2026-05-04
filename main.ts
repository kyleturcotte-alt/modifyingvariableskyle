let hungryness = 0
let hungryness_to = 0
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        hungryness = hungryness + 1
        basic.showNumber(hungryness)
    } else if (input.buttonIsPressed(Button.B)) {
        hungryness = 0
    } else {
        basic.showNumber(hungryness)
    }
})
