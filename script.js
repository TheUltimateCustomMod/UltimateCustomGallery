// JavaScript Document

	const artworks = [
		{ src: "images/artwork/Gasso.png", alt: "Artwork 1", focus: "50% 50%" },
		{ src: "images/artwork/RoboticPsycho.png", alt: "Artwork 2", focus: "10% 50%" },
		{ src: "images/artwork/Snowseason.png", alt: "Artwork 3", focus: "50% 50%" }
	];

	let current = 1;

	const left = document.getElementById("slide-left");
	const center = document.getElementById("slide-center");
	const right = document.getElementById("slide-right");
		
	function saveRatio() {
	if (center.naturalWidth) {
		center.style.setProperty("--ratio", center.naturalWidth + " / " + center.naturalHeight);
		}
	}

	center.addEventListener("load", saveRatio);	


	function show() {
		const total = artworks.length;
		const prev = (current - 1 + total) % total;
		const next = (current + 1) % total;

		left.src = artworks[prev].src;
		left.alt = artworks[prev].alt;
		center.src = artworks[current].src;
		center.alt = artworks[current].alt;
		right.src = artworks[next].src;
		right.alt = artworks[next].alt;
	}

	document.getElementById("next").addEventListener("click", function () {
		current = (current + 1) % artworks.length;
		show();
	});

	document.getElementById("prev").addEventListener("click", function () {
		current = (current - 1 + artworks.length) % artworks.length;
		show();
	});

	show();
	function saveRatio() {
	if (center.naturalWidth) {
		center.style.setProperty("--r", center.naturalWidth / center.naturalHeight);
		}
	}

	center.addEventListener("load", saveRatio);







//for oc icon that slides from the side and such

const ocIcons = ["FlameBotyage", "Freeztron", "Acidtel", "Plutina"];

const ocSize = 80;        
const ocGap = 32;         
const ocSeconds = 80;     
const ocMinWidth = 1450;  

const ocSetHeight = ocIcons.length * (ocSize + ocGap);   

function makeOcSide(side) {
	
	const box = document.createElement("div");
	box.setAttribute("aria-hidden", "true");
	Object.assign(box.style, {
		position: "fixed",
		top: "0",
		bottom: "0",
		width: (ocSize + 10) + "px",
		overflow: "hidden",
		pointerEvents: "none",
		zIndex: "-1",
		display: "none",
	});
	box.style[side] = "10px";

	
	const track = document.createElement("div");
	track.style.display = "flow-root";

	
	const list = side === "right" ? ocIcons.slice().reverse() : ocIcons;

	
	for (let copy = 0; copy < 4; copy++) {
		list.forEach(function (name) {
			const img = document.createElement("img");
			img.src = "images/icons/" + name + "Icon.png";
			img.alt = "";
			Object.assign(img.style, {
				imageRendering: "pixelated",
				display: "block",
				width: ocSize + "px",
				height: ocSize + "px",
				margin: "0 auto " + ocGap + "px",
				objectFit: "cover",
			});
			track.appendChild(img);
		});
	}

	box.appendChild(track);
	document.body.appendChild(box);

	
	if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
		const up = "translateY(" + (-ocSetHeight) + "px)";
		const none = "translateY(0px)";
		track.animate(
			side === "left" ? [{ transform: up }, { transform: none }] : [{ transform: none }, { transform: up }],
			{ duration: ocSeconds * 1000, iterations: Infinity, easing: "linear" }
		);
	}

	return box;
}

const ocBoxes = [makeOcSide("left"), makeOcSide("right")];


const ocWide = window.matchMedia("(min-width: " + ocMinWidth + "px)");

function showOcIcons() {
	ocBoxes.forEach(function (box) {
		box.style.display = ocWide.matches ? "block" : "none";
	});
}

ocWide.addEventListener("change", showOcIcons);
showOcIcons();