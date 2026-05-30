import { test, expect } from '@playwright/test';

test.describe('TodoMVC Application', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the TodoMVC app
    await page.goto('/');
    // Wait for the DOM to be ready
    await page.waitForLoadState('domcontentloaded');
    // Wait for the input element to exist
    await page.waitForSelector('input.new-todo', { timeout: 10000 });
  });

  test('1. Should add a single todo', async ({ page }) => {
    // Get the input field using CSS selector
    const inputField = page.locator('input.new-todo');
    
    // Add a todo
    await inputField.fill('Buy milk');
    await page.keyboard.press('Enter');
    
    // Verify todo was added
    await expect(page.locator('li')).toContainText('Buy milk');
    
    // Verify counter shows 1 item
    await expect(page.locator('strong')).toContainText('1');
  });

  test('2. Should add multiple todos', async ({ page }) => {
    const inputField = page.locator('input.new-todo');
    
    // Add first todo
    await inputField.fill('Learn Playwright');
    await page.keyboard.press('Enter');
    
    // Add second todo
    await inputField.fill('Build test suite');
    await page.keyboard.press('Enter');
    
    // Add third todo
    await inputField.fill('Deploy to production');
    await page.keyboard.press('Enter');
    
    // Verify all todos are visible
    await expect(page.locator('li')).toHaveCount(3);
    await expect(page.locator('li')).toContainText('Learn Playwright');
    await expect(page.locator('li')).toContainText('Build test suite');
    await expect(page.locator('li')).toContainText('Deploy to production');
    
    // Verify counter shows 3 items
    await expect(page.locator('strong')).toContainText('3');
  });

  test('3. Should mark a todo as complete', async ({ page }) => {
    const inputField = page.locator('input.new-todo');
    
    // Add a todo
    await inputField.fill('Complete project');
    await page.keyboard.press('Enter');
    
    // Get the checkbox and click it
    const checkbox = page.locator('input[type="checkbox"]').first();
    await checkbox.check();
    
    // Verify todo appears completed (has 'completed' class)
    await expect(page.locator('li.completed')).toContainText('Complete project');
    
    // Verify counter shows 0 items (completed items don't count)
    await expect(page.locator('strong')).toContainText('0');
  });

  test('4. Should delete a todo', async ({ page }) => {
    const inputField = page.locator('input.new-todo');
    
    // Add a todo
    await inputField.fill('Temporary task');
    await page.keyboard.press('Enter');
    
    // Verify todo was added
    await expect(page.locator('li')).toHaveCount(1);
    
    // Hover over the item to reveal delete button and click it
    const todoItem = page.locator('li').first();
    await todoItem.hover();
    const deleteButton = todoItem.locator('button.destroy');
    await deleteButton.click();
    
    // Verify todo was deleted
    await expect(page.locator('li')).toHaveCount(0);
  });

  test('5. Should edit a todo by double-clicking', async ({ page }) => {
    const inputField = page.locator('input.new-todo');
    
    // Add a todo
    await inputField.fill('Original text');
    await page.keyboard.press('Enter');
    
    // Double-click to edit
    const todoLabel = page.locator('li label').first();
    await todoLabel.dblclick();
    
    // Fill in the new text
    const editInput = page.locator('li .edit');
    await editInput.fill('Updated text');
    await page.keyboard.press('Enter');
    
    // Verify todo was updated
    await expect(page.locator('li')).toContainText('Updated text');
    await expect(page.locator('li')).not.toContainText('Original text');
  });

  test('6. Should filter todos - show only active todos', async ({ page }) => {
    const inputField = page.locator('input.new-todo');
    
    // Add todos
    await inputField.fill('Active task 1');
    await page.keyboard.press('Enter');
    await inputField.fill('Complete me');
    await page.keyboard.press('Enter');
    
    // Complete the second todo
    const checkboxes = page.locator('input[type="checkbox"]');
    await checkboxes.nth(1).check();
    
    // Click on Active filter
    const activeLink = page.locator('a').filter({ hasText: 'Active' });
    await activeLink.click();
    
    // Verify only active todo is shown
    await expect(page.locator('li')).toContainText('Active task 1');
    const visibleItems = page.locator('li:not(.hidden)');
    await expect(visibleItems).toHaveCount(1);
  });

  test('7. Should filter todos - show only completed todos', async ({ page }) => {
    const inputField = page.locator('input.new-todo');
    
    // Add todos
    await inputField.fill('Task 1');
    await page.keyboard.press('Enter');
    await inputField.fill('Task 2');
    await page.keyboard.press('Enter');
    
    // Complete both todos
    const checkboxes = page.locator('input[type="checkbox"]');
    await checkboxes.nth(0).check();
    await checkboxes.nth(1).check();
    
    // Click on Completed filter
    const completedLink = page.locator('a').filter({ hasText: 'Completed' });
    await completedLink.click();
    
    // Verify completed todos are shown
    const visibleItems = page.locator('li.completed');
    await expect(visibleItems).toHaveCount(2);
  });

  test('8. Should mark all todos as complete', async ({ page }) => {
    const inputField = page.locator('input.new-todo');
    
    // Add todos
    await inputField.fill('Task 1');
    await page.keyboard.press('Enter');
    await inputField.fill('Task 2');
    await page.keyboard.press('Enter');
    await inputField.fill('Task 3');
    await page.keyboard.press('Enter');
    
    // Click "Mark all as complete" checkbox
    const markAllCheckbox = page.locator('input#toggle-all');
    await markAllCheckbox.check();
    
    // Verify all todos are marked as complete
    const completedItems = page.locator('li.completed');
    await expect(completedItems).toHaveCount(3);
    
    // Verify counter shows 0 items
    await expect(page.locator('strong')).toContainText('0');
  });

  test('9. Should clear completed todos', async ({ page }) => {
    const inputField = page.locator('input.new-todo');
    
    // Add and complete some todos
    await inputField.fill('Keep this');
    await page.keyboard.press('Enter');
    await inputField.fill('Delete this');
    await page.keyboard.press('Enter');
    
    // Complete only the second todo
    const checkbox = page.locator('input[type="checkbox"]').nth(1);
    await checkbox.check();
    
    // Click clear completed
    const clearButton = page.locator('button.clear-completed');
    await clearButton.click();
    
    // Verify only active todo remains
    await expect(page.locator('li')).toHaveCount(1);
    await expect(page.locator('li')).toContainText('Keep this');
  });

  test('10. Should display correct todo count', async ({ page }) => {
    const inputField = page.locator('input.new-todo');
    const counter = page.locator('strong');
    
    // Add first todo
    await inputField.fill('First');
    await page.keyboard.press('Enter');
    await expect(counter).toContainText('1');
    
    // Add second todo
    await inputField.fill('Second');
    await page.keyboard.press('Enter');
    await expect(counter).toContainText('2');
    
    // Complete one todo
    const checkbox = page.locator('input[type="checkbox"]').first();
    await checkbox.check();
    await expect(counter).toContainText('1');
    
    // Add third todo
    await inputField.fill('Third');
    await page.keyboard.press('Enter');
    await expect(counter).toContainText('2');
    
    // Complete another todo
    const checkboxes = page.locator('input[type="checkbox"]');
    await checkboxes.nth(1).check();
    await expect(counter).toContainText('1');
  });
});

