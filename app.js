const $color = document.querySelector("#color");
const $toonimg = document.querySelector("#toon-img");
const $tooncolor = document.querySelector("#toon-color");
const $hue = document.querySelector("#hue");
const $saturation = document.querySelector("#saturation");
const $lightness = document.querySelector("#lightness");
const $form = document.querySelector("form");
const $coloruser = document.querySelector("#color-user");
const $colorscore = document.querySelector("#color-score");
const $scoresentence = document.querySelector("#score-sentence");
const $coloranswer = document.querySelector("#color-answer");
const $colordisplay = document.querySelector("#color-display");
const $h1 = document.querySelector("#toon-name");

let actualHue = 0;
let actualSat = "50";
let actualLit = "50";
let actualHSL = actualHue + actualSat + actualLit;
let isOpenned = false;
let lastPage = [
	1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
	22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
	41, 42, 43,
];
let choicedPage;

document.addEventListener("DOMContentLoaded", () => {
	loadImage();
	hueChanger();
	satChanger();
});

$hue.addEventListener("input", () => {
	const inputValue = parseInt($hue.value);
	actualHue = inputValue;
	hueChanger();
});

function hueChanger() {
	actualHSL = actualHue + " " + actualSat + " " + actualLit;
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
}
$saturation.addEventListener("input", () => {
	const inputValue = parseInt($saturation.value);
	actualSat = inputValue;
	satChanger();
});

function satChanger() {
	actualHSL = actualHue + " " + actualSat + " " + actualLit;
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
}

$lightness.addEventListener("input", () => {
	const inputValue = parseInt($lightness.value);
	actualLit = inputValue;
	actualHSL = actualHue + " " + actualSat + " " + actualLit;
	console.log(actualHSL + "litchangerf");

	$color.style.background = `hsl(${actualHSL})`;
	$tooncolor.style.background = `hsl(${actualHSL})`;
});

$form.addEventListener("submit", async (e) => {
	console.log(actualHue, actualSat, actualLit);
	e.preventDefault();
	console.log(parseInt(actualHue), parseInt(actualSat), parseInt(actualLit));
	if (!isOpenned) {
		const request = await fetch(
			`http://10.69.4.8:3000/v1/toons/${choicedPage}/validate`,
			{
				method: "POST",
				headers: {
					Authorization: "Bearer 123",
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					hue: parseInt(actualHue),
					saturation: parseInt(actualSat),
					lightness: parseInt(actualLit),
				}),
			},
		);
		const response = await request.json();
		showScore(
			response.hue,
			response.saturation,
			response.lightness,
			response.score,
		);
		isOpenned = true;
		$colordisplay.style.display = "grid";
	} else {
		$colordisplay.style.display = "none";
		isOpenned = false;
		loadImage();
	}
});

function showScore(hue, saturation, lightness, score) {
	$colordisplay.inactive = false;
	$coloruser.textContent = `H${actualHue} S${actualSat}, L${actualLit}`;
	$colorscore.textContent = Math.floor(score) + "%";
	if (parseInt(score) < 40)
		$scoresentence.textContent = "Faut se calmer sur le pastis monsieur";
	if (parseInt(score) >= 40 && parseInt(score) < 100)
		$scoresentence.textContent = "Faut re-regarder la saga monsieur";
	if (parseInt(score) == 100)
		$scoresentence.textContent =
			"J'en ai vu des poulets, mais toi t'es bien vilain";
	$coloranswer.textContent = `H${hue} S${saturation} L${lightness}`;
	$tooncolor.style.background = `hsl(${hue} + " " + ${saturation} + " " + ${lightness})`;
}

async function loadImage() {
	if (lastPage.length == 0)
		lastPage = [
			1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
			20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36,
			37, 38, 39, 40, 41, 42, 43,
		];
	choicedPage = Math.floor(Math.random() * (lastPage.length - 1));
	lastPage.splice(choicedPage, 1);
	const request = await fetch(
		`http://10.69.4.8:3000/v1/toons?page=${choicedPage}`,
		{
			method: "GET",
			headers: {
				Authorization: "Bearer 123",
			},
		},
	);
	const response = await request.json();
	$h1.textContent = response[0].name;
	$toonimg.src = response[0].cover;
	console.log(response);
}
