const r = require("raylib")
let red = 0;
let green = 0;
let blue = 0;
const getPoints = function (radius, count) {
    const points = [];
    let angle = 0;
    let i = count;
    while (i) {
        const x = 500 + radius * Math.cos(angle * Math.PI / 180);
        const y = 500 + radius * Math.sin(angle * Math.PI / 180);
        points.push({ x, y });
        angle += (360 / count);
        i--;
    }

    return points;
}

const setup = function () {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(1000, 1000, "pattern");
    r.SetTargetFPS(10);

    const points = getPoints(200, 500);

    return points;
}

const update = function (points) {
    // // if (green >= 255) {
    // //     blue++;
    // // }
    // // if (red >= 255) {
    // //     green++;
    // // }
    // // red++;
    // red += 3;
    // green += 2 % red;
    // blue += 1 % green;
}
let multiplier = 1;

const draw = function (points) {
    const limit = points.length;
    const color = {
        1: r.LIGHTGRAY,
        2: r.GRAY,
        3: r.DARKGRAY,
        4: r.YELLOW,
        5: r.GOLD,
        6: r.ORANGE,
        7: r.PINK,
        8: r.RED,
        9: r.MAROON,
        10: r.GREEN,
        11: r.LIME,
        12: r.DARKGREEN,
        13: r.SKYBLUE,
        14: r.BLUE,
        15: r.DARKBLUE,
        16: r.PURPLE,
        17: r.VIOLET,
        18: r.DARKPURPLE,
        19: r.BEIGE,
        20: r.BROWN,
        21: r.DARKBROWN,
        22: r.WHITE,
        23: r.BLACK,
        24: r.BLANK,
        25: r.MAGENTA,
        0: r.RAYWHITE,
    }

    r.BeginDrawing()
    r.ClearBackground(r.BLACK);
    console.log({ r: red, g: green, b: blue });
    // const color = { r: red % 255, g: red % green, b: green % blue, a: 255 };
    for (let index = 0; index < limit; index++) {
        r.DrawLineEx(points[index], points[(index * multiplier) % limit], 1, color[index % 25]);
    }
    multiplier += 1;
    // r.DrawCircle(500, 500, 100, color)
    r.EndDrawing();

}

const loop = function (points) {
    while (!r.WindowShouldClose()) {
        draw(points);
        update(points);
    }
}

const main = function () {

    const points = setup();
    loop(points);
}

main();