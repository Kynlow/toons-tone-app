const $color = document.querySelector("#color");
const $toonimg = document.querySelector("#toon-img");
const $tooncolor = document.querySelector("#toon-color");
const $hue = document.querySelector("#hue");
const $saturation = document.querySelector("#saturation");
const $lightness = document.querySelector("#lightness");
const $nextbtn = document.querySelector("#next-btn");

let actualHue = "";
let actualSat = " 100%";
let actualLit = " 50%";
let actualHSL = actualHue + actualSat + actualLit;

document.addEventListener("DOMContentLoaded", () => {
	loadImage();
});

$hue.addEventListener("input", () => {
	const inputValue = parseInt($hue.value);
	actualHue = inputValue;
	actualHSL = actualHue + actualSat + actualLit;
	$color.style.background = `hsl(${actualHSL})`;
	$tooncolor.style.background = `hsl(${actualHSL})`;
	$saturation.style.background = `linear-gradient(
		0deg,
		hsl(${actualHue} 0% 100%) 0%,
		hsl(${actualHue} 16.66% 92%) 16.66%,
		hsl(${actualHue} 33.33% 84%) 33.33%,
		hsl(${actualHue} 50% 76%) 50%,
		hsl(${actualHue} 66.66% 68%) 66.66%,
		hsl(${actualHue} 83.33% 60%) 83.33%,
		hsl(${actualHue} 100% 50%) 100%
	)`;
});
$saturation.addEventListener("input", () => {
	const inputValue = parseInt($saturation.value);
	actualSat = " " + inputValue;
	actualHSL = actualHue + actualSat + actualLit;
	$color.style.background = `hsl(${actualHSL})`;
	$tooncolor.style.background = `hsl(${actualHSL})`;

	$lightness.style.background = `linear-gradient(
		0deg,
		hsl(${actualHue} ${actualSat}% 4%) 0%,
		hsl(${actualHue} ${actualSat}% 20%) 16.66%,
		hsl(${actualHue} ${actualSat}% 36%) 33.33%,
		hsl(${actualHue} ${actualSat}% 52%) 50%,
		hsl(${actualHue} ${actualSat}% 68%) 66.66%,
		hsl(${actualHue} ${actualSat}% 84%) 83.33%,
		hsl(${actualHue} ${actualSat}% 100%) 100%
	)`;
});

$lightness.addEventListener("input", () => {
	const inputValue = parseInt($lightness.value);
	actualLit = " " + inputValue;
	actualHSL = actualHue + actualSat + actualLit;
	$color.style.background = `hsl(${actualHSL})`;
	$tooncolor.style.background = `hsl(${actualHSL})`;
});

async function loadImage() {
	const request = await fetch("http://10.69.4.8:3000/v1/toons?page=1", {
		method: "GET",
		headers: {
			Authorization: "Bearer 123",
		},
	});
	const response = await request.json();
	$toonimg.src = response[0].cover;
	console.log(response);
}

$nextbtn.addEventListener("click", async () => {
	const request = await fetch("http://10.69.4.8:3000/v1/toons/1/validate", {
		method: "POST",
		body: {
			hue: parseInt(actualHue),
			saturation: parseInt(actualSat),
			lightness: parseInt(actualLit),
		},
	});

});
