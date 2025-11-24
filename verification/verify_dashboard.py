from playwright.sync_api import sync_playwright

def verify_dashboard():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            # Navigate to the app (localhost:3000)
            print("Navigating to http://localhost:3000")
            page.goto("http://localhost:3000")

            # Wait for content to load
            print("Waiting for page load...")
            # We expect the Login Screen first. Look for "Smart School Bus"
            page.wait_for_selector("text=Smart School Bus", timeout=10000)

            # Click "Get Started"
            print("Clicking Get Started...")
            page.get_by_role("button", name="Get Started").click()

            # Wait for "Sign In" button
            print("Waiting for Sign In button...")
            page.wait_for_selector("button:has-text('Sign In')", timeout=5000)

            # Click "Sign In" (mock login) - Use exact=True to avoid matching "Sign in with Google"
            print("Clicking Sign In...")
            page.get_by_role("button", name="Sign In", exact=True).click()

            # Wait for Dashboard (Alexa Mornis)
            print("Waiting for Dashboard...")
            page.wait_for_selector("text=Alexa Mornis", timeout=10000)

            # Verify Bus List is loaded
            page.wait_for_selector("text=Track School Bus")

            # Take screenshot
            print("Taking screenshot...")
            page.screenshot(path="verification/dashboard_verified.png")
            print("Screenshot saved to verification/dashboard_verified.png")

        except Exception as e:
            print(f"Error: {e}")
            page.screenshot(path="verification/error_state.png")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_dashboard()
