"use strict";

class BoardImport {
	static #jobsUrl = "/api/v3/board-import/jobs";
	static #gatewayErrorStatuses = [502, 503, 504];
	static #importBoardButtonInRoom = '[data-testid="import-board-button"]';
	static #importDialog = '[data-testid="board-import-dialog"]';
	static #linkInput = '[data-testid="board-import-link"] input';
	static #edumapsSource = '[data-testid="board-import-source-edumaps"] input';
	static #fileInput = '[data-testid="board-import-file"] input[type="file"]';
	static #importButton = '[data-testid="board-import-dialog-confirm"]';
	static #closeButton = '[data-testid="board-import-dialog-cancel"]';
	static #jobStatus = '[data-testid="board-import-job-status"]';
	static #importError = '[data-testid="board-import-error"]';
	static #jobTile = '[data-testid="board-import-job-tile"]';
	static #notificationText = '[data-testid="alert-text"]';
	static #notification = ".v-alert";
	static #notificationCloseButton = ".v-alert__close button";
	static #importReportMenuAction = '[data-testid="kebab-menu-action-import-report"]';
	static #reportDialog = '[data-testid="board-import-report-dialog"]';
	static #reportRow = '[data-testid="board-import-report-row"]';
	static #reportList = '[data-testid="board-import-report-list"]';
	static #reportTable = '[data-testid="board-import-report-table"]';
	static #reportCount = '[data-testid^="board-import-report-count-"]';
	static #reportCloseButton = '[data-testid="board-import-report-close"]';
	static #reportOpenBoardButton = '[data-testid="board-import-report-open-board"]';

	waitForBoardImportApi() {
		this.#waitForJobsRoute(12);
		// The jobs route answers also when the import is off, so only the config shows the flag.
		cy.request("/api/v3/config/public").then(({ body }) => {
			expect(
				body.FEATURE_BOARD_IMPORT_ENABLED,
				"FEATURE_BOARD_IMPORT_ENABLED"
			).to.eq(true);
		});
	}

	// The board import API runs in its own pod, which can still start up on a new namespace.
	#waitForJobsRoute(triesLeft) {
		cy.request({
			url: `${BoardImport.#jobsUrl}/000000000000000000000000`,
			failOnStatusCode: false,
		}).then(({ status }) => {
			if (BoardImport.#gatewayErrorStatuses.includes(status) && triesLeft > 1) {
				cy.wait(10000).then(() => this.#waitForJobsRoute(triesLeft - 1));

				return;
			}

			expect(status, "status of the board import API").to.not.be.oneOf(
				BoardImport.#gatewayErrorStatuses
			);
		});
	}

	clickOnImportBoardButtonInRoom() {
		cy.get(BoardImport.#importBoardButtonInRoom).click();
	}

	seeBoardImportDialog() {
		cy.get(BoardImport.#importDialog).should("be.visible");
	}

	enterLinkInBoardImportDialog(link) {
		cy.get(BoardImport.#linkInput).clear().type(link);
	}

	clickOnImportButtonInBoardImportDialog() {
		cy.get(BoardImport.#importButton).click();
	}

	closeBoardImportDialog() {
		cy.get(BoardImport.#closeButton).click();
		cy.get(BoardImport.#importDialog).should("not.exist");
	}

	reloadPage() {
		cy.reload();
	}

	seeReportOfFinishedBoardImport(timeoutInSeconds) {
		this.#seeBoardImportStartedWithoutError(timeoutInSeconds);
		// The report takes the place of the dialog when the import finishes. A failed import stays in the dialog.
		cy.get(
			`${BoardImport.#reportDialog}, ${BoardImport.#jobStatus}[data-status="failed"]`,
			{ timeout: timeoutInSeconds * 1000 }
		).then(($elements) => {
			expect(
				$elements.filter(BoardImport.#jobStatus).text().trim(),
				"failure in the board import dialog"
			).to.be.empty;
		});
		cy.get(BoardImport.#importDialog).should("not.exist");
	}

	seeBoardImportStarted() {
		// Before the start, the button Cancel of the form has the same test id as the button Close.
		this.#seeBoardImportStartedWithoutError(30);
	}

	// The dialog shows an error and no status when the start of the import fails.
	#seeBoardImportStartedWithoutError(timeoutInSeconds) {
		cy.get(`${BoardImport.#jobStatus}, ${BoardImport.#importError}`, {
			timeout: timeoutInSeconds * 1000,
		}).then(($elements) => {
			expect(
				$elements.filter(BoardImport.#importError).text().trim(),
				"error in the board import dialog"
			).to.be.empty;
		});
	}

	seeBoardImportEndedNotification(boardTitle, timeoutInSeconds) {
		// The notification shows for 10 seconds only, so the test waits for it before other checks.
		cy.contains(BoardImport.#notificationText, boardTitle, {
			timeout: timeoutInSeconds * 1000,
		}).should("be.visible");
	}

	// The notification with the button to show the report stays open. On a phone, it covers the buttons of the report.
	closeBoardImportEndedNotification(boardTitle) {
		cy.contains(BoardImport.#notification, boardTitle)
			.find(BoardImport.#notificationCloseButton)
			.click();
		cy.contains(BoardImport.#notificationText, boardTitle).should("not.exist");
	}

	doNotSeeBoardImportJobTile() {
		// A running import and a failed import both show as a tile.
		cy.get(BoardImport.#jobTile).should("not.exist");
	}

	openImportReportOfBoardInRoom(position) {
		cy.get(`[data-testid="board-dot-menu-${position}"]`).click();
		cy.get(BoardImport.#importReportMenuAction).click();
	}

	seeBoardImportReport() {
		cy.get(BoardImport.#reportDialog).should("be.visible");
	}

	seeCardWithResultInBoardImportReport(cardTitle, result) {
		cy.contains(BoardImport.#reportRow, cardTitle).should(
			"have.attr",
			"data-result",
			result
		);
	}

	seeBoardImportReportOnFullScreen() {
		// The test id is on the overlay, which always covers the screen. The content is the dialog itself.
		cy.get(`${BoardImport.#reportDialog} .v-overlay__content`).should(($content) => {
			const rect = $content[0].getBoundingClientRect();
			const screen = BoardImport.#screenSizeOf($content[0]);

			expect(rect.top, "top edge of the dialog").to.be.closeTo(0, 1);
			expect(rect.left, "left edge of the dialog").to.be.closeTo(0, 1);
			expect(rect.width, "width of the dialog").to.be.closeTo(screen.width, 1);
			expect(rect.height, "height of the dialog").to.be.closeTo(screen.height, 1);
		});
	}

	seeCountsOfBoardImportReportOneBelowTheOther() {
		this.#seeInsideScreen(BoardImport.#reportCount).and(($counts) => {
			const rects = [...$counts].map((count) => count.getBoundingClientRect());

			expect(rects, "counts").to.have.length(3);
			rects.slice(1).forEach((rect, index) => {
				expect(rect.top, "top of the count").to.be.at.least(rects[index].bottom);
			});
		});
	}

	seeCardsOfBoardImportReportAsListThatFitsTheScreen() {
		cy.get(BoardImport.#reportTable).should("not.exist");
		this.#seeFirstReportRowIn(BoardImport.#reportList);
		// A list entry keeps the width of the list also when its content is wider.
		this.#seeInsideScreen(BoardImport.#reportRow).and(($rows) => {
			[...$rows].forEach((row) => {
				expect(
					row.scrollWidth,
					"width of the content of the entry"
				).to.be.at.most(row.clientWidth);
			});
		});
	}

	seeCardsOfBoardImportReportAsTable() {
		cy.get(BoardImport.#reportList).should("not.exist");
		this.#seeFirstReportRowIn(BoardImport.#reportTable);
	}

	// The dialog scrolls its content, and the list or table can be higher than the screen.
	// Cypress sees such an element as not visible, so the check uses one row.
	#seeFirstReportRowIn(container) {
		cy.get(`${container} ${BoardImport.#reportRow}`)
			.first()
			.scrollIntoView()
			.should("be.visible");
	}

	seeButtonsOfBoardImportReportOnScreen() {
		// The dialog is fixed, so `be.visible` also fails when the centre of a button is covered or off the screen.
		cy.get(BoardImport.#reportCloseButton).should("be.visible");
		cy.get(BoardImport.#reportOpenBoardButton).should("be.visible");
		// The whole button must be on the screen, not only its centre.
		this.#seeInsideScreen(
			`${BoardImport.#reportCloseButton}, ${BoardImport.#reportOpenBoardButton}`,
			{ vertically: true }
		).and("have.length", 2);
	}

	// The size without the scrollbar of the page: the dialog does not cover the scrollbar.
	static #screenSizeOf(element) {
		const { clientWidth, clientHeight } = element.ownerDocument.documentElement;

		return { width: clientWidth, height: clientHeight };
	}

	// Content that scrolls can be below the screen, so the vertical check is optional.
	#seeInsideScreen(selector, { vertically = false } = {}) {
		return cy.get(selector).should(($elements) => {
			const screen = BoardImport.#screenSizeOf($elements[0]);

			[...$elements].forEach((element) => {
				const rect = element.getBoundingClientRect();

				// A hidden element has a size of zero and is inside of every bound.
				expect(rect.width, "width").to.be.greaterThan(0);
				expect(rect.height, "height").to.be.greaterThan(0);
				expect(rect.left, "left edge").to.be.at.least(0);
				expect(rect.right, "right edge").to.be.at.most(screen.width);
				if (vertically) {
					expect(rect.top, "top edge").to.be.at.least(0);
					expect(rect.bottom, "bottom edge").to.be.at.most(screen.height);
				}
			});
		});
	}

	closeBoardImportReport() {
		cy.get(BoardImport.#reportCloseButton).click();
		cy.get(BoardImport.#reportDialog).should("not.exist");
	}

	clickOnOpenBoardInBoardImportReport() {
		cy.get(BoardImport.#reportOpenBoardButton).click();
		cy.get(BoardImport.#reportDialog).should("not.exist");
	}

	selectFileInBoardImportDialog(fileName) {
		// The dialog shows the file input only for a source that is imported from a file.
		cy.get(BoardImport.#edumapsSource).check();
		// The native file input is hidden. `force` also skips the disabled check.
		cy.get(BoardImport.#fileInput)
			.should("not.be.disabled")
			.selectFile(`cypress/fixtures/${fileName}`, { force: true });
	}
}
export default BoardImport;
