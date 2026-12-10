var ocIcons = ["FlameBotyage", "Freeztron", "Acidtel", "Roclipse", "Saturnella", "Plutina"];

var ocSize = 80;
var ocGap = 32;
var ocSeconds = 80;
var ocMinWidth = 1450;

var ocSetHeight = ocIcons.length * (ocSize + ocGap);

function makeOcSide(side) {

	var box = document.createElement("div");
	box.style.position = "fixed";
	box.style.top = "0";
	box.style.bottom = "0";
	box.style.width = (ocSize + 10) + "px";
	box.style.overflow = "hidden";
	box.style.pointerEvents = "none";
	box.style.zIndex = "-1";
	box.style.display = "none";
	box.style[side] = "10px";
	box.setAttribute("aria-hidden", "true");

	var strip = document.createElement("div");
	strip.style.display = "flow-root";

	var list = ocIcons.slice();
	if (side === "right") {
		list.reverse();
	}

	for (var copy = 0; copy < 4; copy++) {
		for (var i = 0; i < list.length; i++) {
			var img = document.createElement("img");
			img.src = "images/icons/" + list[i] + "Icon.png";
			img.alt = "";
			img.style.imageRendering = "pixelated";
			img.style.display = "block";
			img.style.width = ocSize + "px";
			img.style.height = ocSize + "px";
			img.style.margin = "0 auto " + ocGap + "px";
			img.style.objectFit = "cover";
			strip.appendChild(img);
		}
	}

	box.appendChild(strip);
	document.body.appendChild(box);

	var animationsOff = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (!animationsOff) {
		var moved = "translateY(" + (-ocSetHeight) + "px)";
		var start = "translateY(0px)";

		var frames;
		if (side === "left") {
			frames = [{ transform: moved }, { transform: start }];
		} else {
			frames = [{ transform: start }, { transform: moved }];
		}

		strip.animate(frames, {
			duration: ocSeconds * 1000,
			iterations: Infinity,
			easing: "linear"
		});
	}

	return box;
}

var leftBox = makeOcSide("left");
var rightBox = makeOcSide("right");

var wideScreen = window.matchMedia("(min-width: " + ocMinWidth + "px)");

function showOcIcons() {
	if (wideScreen.matches) {
		leftBox.style.display = "block";
		rightBox.style.display = "block";
	} else {
		leftBox.style.display = "none";
		rightBox.style.display = "none";
	}
}

wideScreen.addEventListener("change", showOcIcons);
showOcIcons();

var zoomPictures = document.querySelectorAll(".zoomable");

for (var z = 0; z < zoomPictures.length; z++) {
	addZoom(zoomPictures[z]);
}

function addZoom(picture) {

	function openPicture() {
		var darkBox = document.createElement("div");
		darkBox.className = "lightbox";

		var bigPicture = document.createElement("img");
		bigPicture.src = picture.src;
		bigPicture.alt = picture.alt;
		darkBox.appendChild(bigPicture);

		function closePicture() {
			darkBox.remove();
			document.removeEventListener("keydown", checkEscape);
		}

		function checkEscape(event) {
			if (event.key === "Escape") {
				closePicture();
			}
		}

		darkBox.addEventListener("click", closePicture);
		document.addEventListener("keydown", checkEscape);
		document.body.appendChild(darkBox);
	}

	picture.addEventListener("click", openPicture);

	picture.addEventListener("keydown", function (event) {
		if (event.key === "Enter") {
			openPicture();
		}
	});
}

var sliderBoxes = document.querySelectorAll(".carousel");

for (var b = 0; b < sliderBoxes.length; b++) {
	makeSlider(sliderBoxes[b]);
}

function makeSlider(box) {

	var slides = [];
	for (var i = 0; i < box.children.length; i++) {
		var item = box.children[i];
		if (item.tagName === "IMG" || item.className === "char") {
			slides.push(item);
		}
	}

	var total = slides.length;
	if (total === 0) {
		return;
	}

	var showThumbs = box.classList.contains("thumbs");
	var current = 0;
	var moving = false;
	var cleanUp = null;
	var timer = null;

	var strip = document.createElement("div");
	strip.className = "slide-track";
	for (var s = 0; s < total; s++) {
		strip.appendChild(slides[s]);
	}
	box.appendChild(strip);

	var pictures = strip.querySelectorAll("img");
	for (var p = 0; p < pictures.length; p++) {
		if (pictures[p].decode) {
			pictures[p].decode().catch(function () {});
		}
	}

	var markers = [];

	if (showThumbs) {
		var thumbHolder = document.createElement("div");
		thumbHolder.className = "thumb-strip";
		for (var t = 0; t < total; t++) {
			var thumb = makeThumb(t);
			thumbHolder.appendChild(thumb);
			markers.push(thumb);
		}
		box.appendChild(thumbHolder);
	} else {
		var dotHolder = document.createElement("div");
		dotHolder.className = "slide-dots";
		for (var d = 0; d < total; d++) {
			var dot = document.createElement("span");
			dotHolder.appendChild(dot);
			markers.push(dot);
		}
		box.appendChild(dotHolder);
	}

	function makeThumb(index) {
		var button = document.createElement("button");
		button.type = "button";
		button.className = "thumb";
		button.setAttribute("aria-label", "Show image " + (index + 1));

		var source;
		if (slides[index].tagName === "IMG") {
			source = slides[index];
		} else {
			source = slides[index].querySelector("img");
		}

		var small = document.createElement("img");
		small.src = source.src;
		small.alt = "";
		button.appendChild(small);

		button.addEventListener("click", function () {
			if (index > current) {
				slideTo(index, 1);
			} else {
				slideTo(index, -1);
			}
		});
		return button;
	}

	function moveStrip(percent, useAnimation) {
		if (useAnimation) {
			strip.offsetWidth;
			strip.style.transition = "";
		} else {
			strip.style.transition = "none";
		}
		strip.style.transform = "translateX(" + percent + "%)";
	}

	function updateMarkers() {
		for (var i = 0; i < markers.length; i++) {
			if (i === current) {
				markers[i].classList.add("on");
			} else {
				markers[i].classList.remove("on");
			}
		}
	}

	function arrange(first) {
		for (var i = 0; i < total; i++) {
			strip.appendChild(slides[(first + i) % total]);
		}
	}

	function finishMove() {
		if (!moving) {
			return;
		}
		clearTimeout(timer);
		if (cleanUp) {
			cleanUp();
			cleanUp = null;
		}
		moving = false;
	}

	strip.addEventListener("transitionend", function (event) {
		if (event.target === strip) {
			finishMove();
		}
	});

	function slideTo(target, direction) {
		if (moving || target === current) {
			return;
		}
		moving = true;

		var old = current;
		current = target;
		updateMarkers();

		var order = [];
		if (direction === 1) {
			order.push(old);
			order.push(target);
		} else {
			order.push(target);
			order.push(old);
		}
		for (var i = 0; i < total; i++) {
			var index = (target + i) % total;
			if (index !== old && index !== target) {
				order.push(index);
			}
		}
		for (var n = 0; n < order.length; n++) {
			strip.appendChild(slides[order[n]]);
		}

		cleanUp = function () {
			arrange(target);
			moveStrip(0, false);
		};

		if (direction === 1) {
			moveStrip(-100, true);
		} else {
			moveStrip(-100, false);
			moveStrip(0, true);
		}

		timer = setTimeout(finishMove, 600);
	}

	function makeArrow(direction, symbol, label) {
		var button = document.createElement("button");
		button.type = "button";
		if (direction === -1) {
			button.className = "slide-arrow left";
		} else {
			button.className = "slide-arrow right";
		}
		button.innerHTML = symbol;
		button.setAttribute("aria-label", label);
		button.addEventListener("click", function () {
			slideTo((current + direction + total) % total, direction);
		});
		box.appendChild(button);
	}

	if (total > 1) {
		makeArrow(-1, "&#9664;", "Previous artwork");
		makeArrow(1, "&#9654;", "Next artwork");
	}

	moveStrip(0, false);
	updateMarkers();
}