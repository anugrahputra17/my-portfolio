import { test, expect } from "@playwright/test";

const EN = "http://localhost:3000/en";
const ID = "http://localhost:3000/id";

// ─────────── FUNCTIONAL ───────────

test.describe("Functional", () => {
  test("halaman utama EN termuat dengan status 200", async ({ page }) => {
    const res = await page.goto(EN);
    expect(res?.status()).toBe(200);
  });

  test("halaman utama ID termuat dengan status 200", async ({ page }) => {
    const res = await page.goto(ID);
    expect(res?.status()).toBe(200);
  });

  test("semua section visible di homepage", async ({ page }) => {
    await page.goto(EN);
    const sections = ["home", "about", "expertise", "projects", "experience", "certifications", "contact"];
    for (const id of sections) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
  });

  test("navbar smooth-scroll ke setiap section", async ({ page }) => {
    await page.goto(EN);
    const links = ["about", "expertise", "experience", "certifications"];
    for (const link of links) {
      await page.click(`text="${link.charAt(0).toUpperCase() + link.slice(1)}"`);
      await expect(page.locator(`#${link}`)).toBeInViewport();
    }
  });

  test("button 'View My Work' scroll ke section", async ({ page }) => {
    await page.goto(EN);
    await page.locator('a:has-text("View My Work")').first().click({ force: true });
    await page.waitForTimeout(1000);
    await expect(page.locator("#projects")).toBeInViewport();
  });

  test("button 'Download CV' memiliki atribut download", async ({ page }) => {
    await page.goto(EN);
    const btn = page.locator('a[download]');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveAttribute("href", "/cv.pdf");
  });

  test("social links di hero section memiliki href valid", async ({ page }) => {
    await page.goto(EN);
    const socialLinks = page.locator("section#home a[target='_blank']");
    const count = await socialLinks.count();
    expect(count).toBeGreaterThanOrEqual(2);
    for (let i = 0; i < count; i++) {
      const href = await socialLinks.nth(i).getAttribute("href");
      expect(href).toMatch(/^https?:\/\//);
    }
  });

  test("tombol Say Hello / CTA mengarah ke email", async ({ page }) => {
    await page.goto(EN);
    const cta = page.locator('a[href^="mailto:"]').first();
    await expect(cta).toBeVisible();
    const mail = await cta.getAttribute("href");
    expect(mail).toMatch(/^mailto:/);
  });
});

// ─────────── DARK MODE ───────────

test.describe("Dark Mode", () => {
  test("dark class ada di html saat pertama load", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    await page.goto(EN);
    await expect(page.locator("html")).toHaveClass(/dark/);
  });

  test("toggle dark mode menghapus class dark", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    await page.goto(EN);
    const toggle = page.locator('button[aria-label="Toggle theme"]').first();
    await toggle.click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
  });

  test("toggle dark mode bolak-balik berfungsi", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    await page.goto(EN);
    const toggle = page.locator('button[aria-label="Toggle theme"]').first();
    await toggle.click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
    await toggle.click();
    await expect(page.locator("html")).toHaveClass(/dark/);
  });
});

// ─────────── i18n ───────────

test.describe("i18n", () => {
  test("halaman EN menampilkan teks bahasa Inggris", async ({ page }) => {
    await page.goto(EN);
    await expect(page.locator("text=Available for New Challenges")).toBeVisible();
  });

  test("halaman ID menampilkan teks bahasa Indonesia", async ({ page }) => {
    await page.goto(ID);
    await expect(page.locator("text=Tersedia untuk Tantangan Baru")).toBeVisible();
  });

  test("language switcher toggle EN ke ID", async ({ page }) => {
    await page.goto(EN);
    const switcher = page.locator('button[aria-label="Switch language"]').first();
    await switcher.click();
    await expect(page.locator("text=Tersedia untuk Tantangan Baru")).toBeVisible({ timeout: 10000 });
  });

  test("language switcher toggle ID ke EN", async ({ page }) => {
    await page.goto(ID);
    const switcher = page.locator('button[aria-label="Switch language"]').first();
    await switcher.click();
    await expect(page.locator("text=Available for New Challenges")).toBeVisible({ timeout: 10000 });
  });
});

// ─────────── RESPONSIVE ───────────

test.describe("Responsive", () => {
  test("mobile: hamburger menu muncul dan bisa diklik", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(EN);
    const menuBtn = page.locator('button[aria-label="Menu"]');
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();
    await expect(page.getByRole("link", { name: "About" }).first()).toBeVisible({ timeout: 3000 });
  });

  test("mobile: navigasi dari hamburger menu berfungsi", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(EN);
    await page.locator('button[aria-label="Menu"]').click();
    await page.getByRole("link", { name: "About" }).first().click();
    await expect(page.locator("#about")).toBeInViewport();
  });

  test("desktop: floating socials visible", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(EN);
    await expect(page.locator("section#home a[target='_blank']").first()).toBeVisible();
  });

  test("semua section tidak overflow-x", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(EN);
    const overflow = await page.evaluate(() => document.body.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
  });
});

// ─────────── 404 ───────────

test.describe("404 Pages", () => {
  test("project slug random menampilkan 404", async ({ page }) => {
    const res = await page.goto(`${EN}/projects/tidak-ada`);
    expect(res?.status()).toBe(404);
  });

  test("blog slug random menampilkan 404", async ({ page }) => {
    const res = await page.goto(`${EN}/blog/tidak-ada`);
    expect(res?.status()).toBe(404);
  });
});

// ─────────── AKSESIBILITAS ───────────

test.describe("Accessibility", () => {
  test("tombol theme toggle punya aria-label", async ({ page }) => {
    await page.goto(EN);
    await expect(page.locator('button[aria-label="Toggle theme"]').first()).toBeVisible();
  });

  test("language switcher punya aria-label", async ({ page }) => {
    await page.goto(EN);
    await expect(page.locator('button[aria-label="Switch language"]').first()).toBeVisible();
  });

  test("hamburger menu punya aria-label", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(EN);
    await expect(page.locator('button[aria-label="Menu"]')).toBeVisible();
  });
});

// ─────────── BLOG & PROJECT DETAIL ───────────

test.describe("Detail Pages", () => {
  test("halaman project detail termuat", async ({ page }) => {
    const res = await page.goto(`${EN}/projects/integrasi-ceisa-4.0`);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
  });

  test("halaman blog detail termuat", async ({ page }) => {
    const res = await page.goto(`${EN}/blog/project-management-tips-for-beginners`);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
  });

  test("detail page punya link back to home", async ({ page }) => {
    await page.goto(`${EN}/projects/integrasi-ceisa-4.0`);
    await expect(page.locator('a[href="/"]').or(page.locator('a:has-text("Back to home")'))).toBeVisible();
  });
});

// ─────────── LAYOUT CONSISTENCY ───────────

test.describe("Layout Consistency", () => {
  test("Navbar logo M.A.P visible", async ({ page }) => {
    await page.goto(EN);
    await expect(page.locator("text=M.A.P").first()).toBeVisible();
  });

  test("footer copyright visible", async ({ page }) => {
    await page.goto(EN);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(page.locator("text=© 2024")).toBeVisible();
  });

  test("semua glass-card memiliki kelas glass-card", async ({ page }) => {
    await page.goto(EN);
    const cards = page.locator(".glass-card");
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(5);
  });

  test("expertise cards memiliki border-l-emerald", async ({ page }) => {
    await page.goto(EN);
    const cards = page.locator("#expertise .border-l-4.border-l-emerald-500");
    const count = await cards.count();
    expect(count).toBe(3);
  });

  test("reveal animation class ada", async ({ page }) => {
    await page.goto(EN);
    const reveals = page.locator(".reveal");
    const count = await reveals.count();
    expect(count).toBeGreaterThan(5);
  });
});
