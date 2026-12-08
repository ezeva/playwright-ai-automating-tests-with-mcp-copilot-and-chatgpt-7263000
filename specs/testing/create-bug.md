# Create Bug End-to-End Test Plan

## Application Overview

Plan browser end-to-end coverage for creating bugs from the authenticated BuggyBoard board. The live Playwright MCP exploration confirmed the Create bug dialog exposes Title, Severity, Owner, and Description; Owner defaults to the current user, Severity defaults to MID, severity selection uses the severity color tokens, blank submission shows field errors while keeping the dialog open, a successful save closes the dialog and adds a row with an integer ID to the Open board, and Cancel, the X button, Escape, and backdrop behavior are available. Use a unique title per creation to avoid collisions. The creation criteria come from specs/features/06-create-bug.md, with severity styling and default Open state from specs/features/08-board-severity.md and specs/features/13-bug-status.md.

## Test Scenarios

### 1. Creating bugs from the board

**Seed:** `tests/seed.spec.ts`

#### 1.1. shows the create form and defaults owner to the signed-in user

**File:** `tests/create-bug/create-form.spec.ts`

**Steps:**
  1. Use the seed to sign in and open the board.
    - expect: The user is authenticated and the board page is visible.
  2. Click the New Bug button.
    - expect: A Create bug dialog opens from the board.
  3. Inspect the form controls and their initial values.
    - expect: Title, Severity, Owner, and Description controls are present, along with Save, Cancel, and a Close (X) control.
    - expect: The owner field is pre-filled with the signed-in user's username.
    - expect: Severity is initially MID and the state field is not part of the create form.

#### 1.2. uses design-token colors for each severity selection

**File:** `tests/create-bug/severity-styling.spec.ts`

**Steps:**
  1. Open the Create bug dialog and select HIGH, MID, then LOW in turn.
    - expect: All three severity choices are available.
    - expect: The selected value displays the matching severity color using --color-severity-high (#b84a2e), --color-severity-mid (#a67c47), and --color-severity-low (#4a6b5e), respectively.
  2. Cancel the form.
    - expect: The dialog closes without creating a bug.

#### 1.3. creates and persists a bug with the entered values

**File:** `tests/create-bug/create-valid-bug.spec.ts`

**Steps:**
  1. Open the Create bug dialog and enter a unique title, select HIGH, retain the current-user owner, and enter a description containing characters such as <, >, and &.
    - expect: Each field contains the entered value and HIGH is visibly styled with the high-severity token.
  2. Click Save.
    - expect: The dialog closes.
    - expect: A new row appears on the Open board with the entered title, HIGH severity, current-user owner, and an automatically assigned integer ID not shared by another row.
  3. Reload the board.
    - expect: The created bug remains visible with the same entered values and ID, confirming it was saved.

#### 1.4. blocks saving when the title is blank

**File:** `tests/create-bug/required-title.spec.ts`

**Steps:**
  1. Open the Create bug dialog, leave Title blank, and fill Severity, Owner, and Description with valid values.
    - expect: Only Title is blank.
  2. Click Save.
    - expect: The dialog remains open, a Title required message is shown, and no new bug is added to the board.

#### 1.5. blocks saving when the owner is blank

**File:** `tests/create-bug/required-owner.spec.ts`

**Steps:**
  1. Open the Create bug dialog, enter valid Title and Description values, select a severity, and clear the pre-filled Owner field.
    - expect: Only Owner is blank.
  2. Click Save.
    - expect: The dialog remains open, an Owner required message is shown, and no new bug is added to the board.

#### 1.6. blocks saving when the description is blank

**File:** `tests/create-bug/required-description.spec.ts`

**Steps:**
  1. Open the Create bug dialog, enter valid Title and Owner values, select a severity, and leave Description blank.
    - expect: Only Description is blank.
  2. Click Save.
    - expect: The dialog remains open, a Description required message is shown, and no new bug is added to the board.

#### 1.7. cancels a populated form with the Cancel button

**File:** `tests/create-bug/cancel-button.spec.ts`

**Steps:**
  1. Open the dialog and enter draft values in the form.
    - expect: The unsaved values are visible in the form.
  2. Click Cancel, then verify the board contains no row for the draft title.
    - expect: The dialog closes and the draft was not saved.

#### 1.8. closes a populated form with the X button without saving

**File:** `tests/create-bug/close-button.spec.ts`

**Steps:**
  1. Open the dialog and enter draft values.
    - expect: The unsaved values are visible in the form.
  2. Click the X control in the dialog's upper-right corner.
    - expect: The dialog closes and no bug with the draft title appears on the board.

#### 1.9. closes a populated form with Escape without saving

**File:** `tests/create-bug/escape-key.spec.ts`

**Steps:**
  1. Open the dialog and enter draft values.
    - expect: The unsaved values are visible in the form.
  2. Press Escape.
    - expect: The dialog closes and no bug with the draft title appears on the board.

#### 1.10. keeps the form open and preserves draft values after a backdrop click

**File:** `tests/create-bug/backdrop-click.spec.ts`

**Steps:**
  1. Open the dialog and enter a title and description.
    - expect: The draft values are visible in the form.
  2. Click the dimmed area outside the dialog.
    - expect: The dialog remains open and the draft values are preserved.
  3. Cancel the form.
    - expect: The dialog closes and the draft was not saved.
