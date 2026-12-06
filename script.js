"use strict";

const container = document.querySelector("#container");

main();

function main() {
	insertButtonAsk();
}

// Choose the size's Button Event
container.addEventListener("click", (e) => {
	if (e.target.id === "ask") {
		const frameSize = parseInt(
			prompt("Please, introduce the size for the frame", 1),
		);

		if (typeof frameSize === "number" && frameSize > 0 && frameSize <= 100) {
			e.target.classList.add("hidden");
			generateFrame(frameSize);
			insertButton();
		} else if (frameSize > 100) {
			alert("The max size it's 100");
		} else {
			alert("Wrong size!!");
		}
	}
});

// Field Painting Event
container.addEventListener("mouseover", (e) => {
	if (e.target.id === "field" && !e.target.classList.contains("hovered")) {
		e.target.classList.add("hovered");
	}
});

container.addEventListener("click", (e) => {
	if (e.target.id === "clean") {
		[...container.children].forEach((current) => {
			if (current.id === "ask") {
				current.classList.remove("hidden");
			} else {
				current.remove();
			}
		});
	}
});

function insertButtonAsk() {
	const btnAsk = document.createElement("button");
	btnAsk.id = "ask";
	btnAsk.textContent = "Choose the size";
	container.append(btnAsk);
}

function generateFrame(size) {
	const frame = document.createElement("div");
	for (let i = 0; i < size; i++) {
		const row = document.createElement("div");
		row.id = "row";

		for (let y = 0; y < size; y++) {
			const field = document.createElement("div");
			field.id = "field";
			row.append(field);
		}

		frame.append(row);
	}
	frame.id = "frame";
	container.append(frame);
}

function insertButton() {
	const btnClean = document.createElement("button");
	btnClean.textContent = "Reset";
	btnClean.id = "clean";

	container.append(btnClean);
}
