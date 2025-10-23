from playwright.sync_api import sync_playwright, Page, expect

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context()
    page = context.new_page()

    try:
        page.goto("http://localhost:5173", timeout=60000)

        # Wait for the main content area to be ready
        main_content = page.locator("main")
        expect(main_content).to_be_visible()

        # Get the toolbar and add an idea node
        toolbar = page.locator('div[class*="Toolbar_container"]') # Using a partial class selector
        idea_button = toolbar.get_by_role("button").first # More robust selector
        idea_button.click()

        # Wait for and then right-click the new node
        new_node = page.get_by_text("New Idea")
        expect(new_node).to_be_visible()
        new_node.click(button='right')

        # Open the doc from the context menu
        open_doc_item = page.get_by_text("Open Doc")
        expect(open_doc_item).to_be_visible()
        open_doc_item.click()

        # Wait for the editor to appear
        doc_editor = page.locator(".prose") # More stable selector
        expect(doc_editor).to_be_visible()

        # Final screenshot
        page.screenshot(path="jules-scratch/verification/verification.png")
        print("Successfully took screenshot.")

    except Exception as e:
        print(f"An error occurred: {e}")
        page.screenshot(path="jules-scratch/verification/error.png")
    finally:
        browser.close()

with sync_playwright() as playwright:
    run(playwright)
