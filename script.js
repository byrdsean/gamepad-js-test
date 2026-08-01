window.addEventListener("gamepadconnected", (e) => {
    console.log("Gamepad connected");
    console.log(e);   

    const actuator = e.gamepad.vibrationActuator;
    const rumbleType = "dual-rumble";
    // const rumbleType = "trigger-rumble";

    actuator.playEffect(rumbleType, {
        startDelay: 0,
        duration: 1000,
        weakMagnitude: 0.0,
        strongMagnitude: 1.0,
    })
    .then((result) => console.log(result));


});

window.addEventListener("gamepaddisconnected", (e) => {
    console.log("Gamepad disconnected");
    console.log(e);
});


const axesDiv = document.getElementById("axes");
const buttonsDiv = document.getElementById("buttons");

function gameLoop(delta) {
    const gamepads = navigator.getGamepads();
    if (gamepads && gamepads.length > 0) {
        const gp = gamepads[0];
        if(gp) {
            const axesArray = gp.axes;
            axesDiv.innerText = `Axes: ${axesArray[0]} ${axesArray[1]} ${axesArray[2]} ${axesArray[3]} `;

            const buttons = gp.buttons;
            const values = buttons.map((button, index) => {
                return `Button: ${index} Pressed: ${button.pressed} Touched: ${button.touched} Value: ${button.value}`;
            }).join("\n\n");
            buttonsDiv.innerText = values;
        }
    }


    requestAnimationFrame(gameLoop);    
}
gameLoop(0);
