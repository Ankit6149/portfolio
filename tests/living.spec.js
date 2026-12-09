import { expect, test } from "@playwright/test";

test("living portfolio renders real artwork and allows direct exploration", async ({page}, testInfo) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/living", {waitUntil: "domcontentloaded"});
  await expect(page).toHaveTitle(/Curiosity is the thread/);
  await expect(page.getByRole("heading", {level:1})).toContainText("Curiosity is");
  await expect(page.locator("#arrival img").first()).toHaveJSProperty("complete", true);
  await expect.poll(() => page.locator("#arrival img").first().evaluate(img=>img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator("video")).toHaveCount(0);
  await expect(page.getByRole("navigation", {name:"Portfolio navigation"})).toBeVisible();
  await page.screenshot({path:"test-results/living-"+testInfo.project.name+"-arrival.png"});
  await page.getByRole("link", {name:"Story", exact:true}).click();
  const notebook=page.getByRole("button", {name:/Turn field notebook page/});
  await expect(notebook).toBeVisible();
  await notebook.click();
  await expect(notebook).toContainText("From life to signals.");
  await page.screenshot({path:"test-results/living-"+testInfo.project.name+"-story.png"});
  await page.getByRole("link", {name:"Work", exact:true}).click();
  await page.getByRole("button", {name:/Hardware Studio/}).click();
  await expect(page.getByRole("heading",{name:"Hardware Studio",exact:true})).toBeVisible();
  await expect(page.getByRole("link",{name:"Inspect repository"})).toHaveAttribute("href","https://github.com/Ankit6149/hardware-studio");
  await page.screenshot({path:"test-results/living-"+testInfo.project.name+"-work.png"});
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBeTruthy();
  expect(errors).toEqual([]);
});

test("reduced motion and pause controls preserve all content",async ({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/living");
  await expect(page.getByRole("button",{name:"Play motion"})).toBeVisible();
  await expect(page.getByRole("heading",{level:1})).toBeVisible();
  await page.getByRole("link",{name:"Research",exact:true}).click();
  await expect(page.getByRole("link",{name:/Explore Emotion-H Net/})).toBeVisible();
  await page.getByRole("link",{name:"Work",exact:true}).click();
  await expect(page.getByRole("heading",{name:/Ideas made/})).toBeVisible();
  await expect(page.locator("video")).toHaveCount(0);
});
