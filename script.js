"use strict";

const frameWidth = 16;
const frameHeight = 16;

const divFrame = document.querySelector("#container");
const btnClean = document.createElement("button");

main();

function main() {
	generateFrame(frameWidth, frameHeight);
}

function generateFrame(Width, Height) {
	const frame = document.createElement("div");
	frame.id = "frame";
	for (let i = 0; i < Height; i++) {
		let row = document.createElement("div");
		row.id = "row";

		for (let y = 0; y < Width; y++) {
			let field = document.createElement("div");
			field.id = "field";
			row.append(field);
		}

		frame.append(row);
	}

	divFrame.append(frame);
}
