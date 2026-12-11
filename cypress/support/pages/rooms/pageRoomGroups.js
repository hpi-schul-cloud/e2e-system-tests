"use strict";

// Every section, the ungrouped one included, carries data-group-id; their DOM order is the page order.
const sectionPositions = ($sections, groupName) => {
	const sections = $sections.toArray();
	return {
		ungrouped: sections.findIndex(
			(section) => section.getAttribute("data-testid") === "room-group-ungrouped"
		),
		group: sections.findIndex(
			(section) =>
				section
					.querySelector('[data-testid="room-group-title"]')
					?.textContent.trim() === groupName
		),
	};
};

// Room counts lead their text ("2 Räume", "2 Räume ausgewählt"); matching the whole leading number keeps "12" from
// passing for "2".
const leadingCount = (count) => new RegExp(`^\\s*${count}(?!\\d)`);

class RoomGroups {
	static #ungroupedSection = '[data-testid="room-group-ungrouped"]';
	static #namedSection = "[data-group-id]";
	static #groupTitle = '[data-testid="room-group-title"]';
	static #groupToggle = '[data-testid="room-group-toggle"]';
	static #groupCount = '[data-testid="room-group-count"]';
	static #groupDragHandle = '[data-testid="room-group-drag-handle"]';
	static #groupMenu = '[data-testid="room-group-menu"]';
	static #groupGrid = '[data-testid="room-group-grid"]';
	static #groupEmptyHint = '[data-testid="room-group-empty"]';
	static #nameInput = '[data-testid="room-group-name-input"]';
	static #nameError = '[data-testid="room-group-name-error"]';
	static #nameDialogConfirm = '[data-testid="room-group-name-dialog-confirm"]';
	static #nameDialogCancel = '[data-testid="room-group-name-dialog-cancel"]';
	static #deleteDialog = '[data-testid="room-group-delete-dialog"]';
	static #deleteDontAsk = '[data-testid="room-group-delete-dont-ask"]';
	static #deleteConfirm = '[data-testid="room-group-delete-confirm"]';
	static #deleteCancel = '[data-testid="room-group-delete-cancel"]';
	static #roomCard = '[data-testid^="board-grid-item-"]';
	static #roomCardMenu = '[data-testid="room-card-menu"]';
	static #moveDialogConfirm = '[data-testid="room-move-dialog-confirm"]';
	static #roomsMenu = '[data-testid="rooms-menu"]';
	static #selectionStart = '[data-testid="room-selection-start"]';
	static #selectionCount = '[data-testid="room-selection-count"]';
	static #selectionMove = '[data-testid="room-selection-move"]';
	static #selectionEnd = '[data-testid="room-selection-end"]';
	static #groupSelectAll = '[data-testid="room-group-select-all"]';
	static #alertMessage = '[data-testid="alert-text"]';

	getGroupSection(groupName) {
		return cy
			.contains(
				`${RoomGroups.#namedSection} ${RoomGroups.#groupTitle}`,
				new RegExp(`^\\s*${Cypress._.escapeRegExp(groupName)}\\s*$`)
			)
			.closest(RoomGroups.#namedSection);
	}

	getSection(sectionName) {
		return sectionName === "Ungrouped"
			? cy.get(RoomGroups.#ungroupedSection)
			: this.getGroupSection(sectionName);
	}

	getRoomCard(roomName) {
		return cy.contains(RoomGroups.#roomCard, roomName);
	}

	clickAddGroup() {
		cy.get('[data-testid="rooms-menu"]').click();
		cy.get('[data-testid="rooms-menu-add-group"]').should("be.visible").click();
	}

	enterGroupName(groupName) {
		cy.get(RoomGroups.#nameInput).find("input").should("be.visible").clear();
		if (groupName.length > 0) {
			cy.get(RoomGroups.#nameInput).find("input").type(groupName, { delay: 0 });
		}
	}

	confirmGroupNameDialog() {
		cy.get(RoomGroups.#nameDialogConfirm).click();
	}

	cancelGroupNameDialog() {
		cy.get(RoomGroups.#nameDialogCancel).click();
	}

	confirmIsRejectedWithError() {
		cy.get(RoomGroups.#nameDialogConfirm).click();
		this.seeGroupNameError();
	}

	seeGroupNameError() {
		cy.get(RoomGroups.#nameError).invoke("text").should("not.be.empty");
		cy.get(RoomGroups.#nameDialogConfirm).should("be.visible");
	}

	seeNameDialogClosed() {
		cy.get(RoomGroups.#nameInput).should("not.exist");
	}

	seeGroup(groupName) {
		this.getGroupSection(groupName).should("be.visible");
	}

	doNotSeeGroup(groupName) {
		cy.get("body").should(($body) => {
			const titles = $body
				.find(`${RoomGroups.#namedSection} ${RoomGroups.#groupTitle}`)
				.toArray();
			const names = titles.map((title) => title.textContent.trim());
			expect(names).not.to.include(groupName);
		});
	}

	seeGroupIsEmpty(groupName) {
		this.getGroupSection(groupName).find(RoomGroups.#roomCard).should("not.exist");
		this.getGroupSection(groupName).find(RoomGroups.#groupEmptyHint).should("exist");
	}

	seeGroupAtPosition(groupName, position) {
		cy.get(`[data-testid="room-group-${position}"]`)
			.find(RoomGroups.#groupTitle)
			.should("have.text", groupName);
	}

	seeUngroupedBeforeAllGroups() {
		cy.get(`${RoomGroups.#ungroupedSection}, ${RoomGroups.#namedSection}`)
			.first()
			.should("have.attr", "data-testid", "room-group-ungrouped");
	}

	openGroupMenu(groupName) {
		this.getGroupSection(groupName).find(RoomGroups.#groupMenu).first().click();
	}

	clickGroupMenuAction(action) {
		cy.get(`[data-testid="room-group-menu-${action}"]`).should("be.visible").click();
	}

	seeDeleteDialog() {
		cy.get(RoomGroups.#deleteDialog).should("be.visible");
	}

	doNotSeeDeleteDialog() {
		cy.wait(500);
		cy.get(RoomGroups.#deleteDialog).should("not.exist");
	}

	checkDoNotAskAgain() {
		cy.get(RoomGroups.#deleteDontAsk).find("input").check({ force: true });
	}

	confirmDeleteDialog() {
		cy.get(RoomGroups.#deleteConfirm).click();
	}

	cancelDeleteDialog() {
		cy.get(RoomGroups.#deleteCancel).click();
	}

	// The section name "Ungrouped" addresses the section of rooms without a group ("Nicht gruppiert").
	toggleGroup(sectionName) {
		this.getSection(sectionName).find(RoomGroups.#groupToggle).click();
	}

	seeGroupCollapsed(sectionName) {
		this.getSection(sectionName)
			.find(RoomGroups.#groupToggle)
			.should("have.attr", "aria-expanded", "false");
		this.getSection(sectionName).should(($section) => {
			const visibleCards = $section.find(RoomGroups.#roomCard).filter(":visible");
			expect(visibleCards).to.have.length(0);
		});
	}

	seeGroupExpanded(sectionName) {
		this.getSection(sectionName)
			.find(RoomGroups.#groupToggle)
			.should("have.attr", "aria-expanded", "true");
	}

	seeGroupAboveUngrouped(groupName) {
		cy.get(RoomGroups.#namedSection).should(($sections) => {
			const positions = sectionPositions($sections, groupName);
			expect(positions.ungrouped, "ungrouped section").to.be.greaterThan(-1);
			expect(positions.group, `section "${groupName}"`).to.be.within(
				0,
				positions.ungrouped - 1
			);
		});
	}

	// Uses "move up" from the group menu as often as needed, so other groups of the user do not matter.
	moveGroupAboveUngrouped(groupName, attemptsLeft = 10) {
		cy.get(RoomGroups.#namedSection).then(($sections) => {
			const before = sectionPositions($sections, groupName);
			expect(before.ungrouped, "ungrouped section").to.be.greaterThan(-1);
			expect(before.group, `section "${groupName}"`).to.be.greaterThan(-1);
			if (before.group < before.ungrouped) return;
			expect(attemptsLeft, "move up attempts left").to.be.greaterThan(0);

			this.openGroupMenu(groupName);
			this.clickGroupMenuAction("move-up");
			cy.get(RoomGroups.#namedSection).should(($moved) => {
				const after = sectionPositions($moved, groupName);
				expect(after.group).to.equal(before.group - 1);
			});
			this.moveGroupAboveUngrouped(groupName, attemptsLeft - 1);
		});
	}

	seeGroupRoomCount(groupName, count) {
		this.getGroupSection(groupName)
			.find(RoomGroups.#groupCount)
			.invoke("text")
			.should("match", leadingCount(count));
	}

	seeRoomInSection(roomName, sectionName) {
		this.getSection(sectionName)
			.find(RoomGroups.#roomCard)
			.should("contain.text", roomName);
	}

	doNotSeeRoomInSection(roomName, sectionName) {
		this.getSection(sectionName).then(($section) => {
			const cards = $section.find(RoomGroups.#roomCard).toArray();
			expect(cards.some((card) => card.textContent.includes(roomName))).to.equal(
				false
			);
		});
	}

	seeRoomExactlyOnce(roomName) {
		cy.get(RoomGroups.#roomCard).then(($cards) => {
			const matches = $cards
				.toArray()
				.filter((card) => card.textContent.includes(roomName));
			expect(matches).to.have.length(1);
		});
	}

	seeRoomAtPositionInSection(roomName, position, sectionName) {
		this.getSection(sectionName)
			.find(RoomGroups.#roomCard)
			.eq(Number(position))
			.should("contain.text", roomName);
	}

	openRoomCardMenu(roomName) {
		this.getRoomCard(roomName).find(RoomGroups.#roomCardMenu).click();
	}

	clickRoomCardMenuAction(action) {
		cy.get(`[data-testid="room-card-menu-${action}"]`).should("be.visible").click();
	}

	chooseMoveTarget(sectionName) {
		const target =
			sectionName === "Ungrouped"
				? cy.get('[data-testid="room-move-target-ungrouped"]')
				: cy.contains('[data-testid^="room-move-target-"]', sectionName);
		target.find("input").check({ force: true });
	}

	confirmMoveDialog() {
		cy.get(RoomGroups.#moveDialogConfirm).click();
	}

	// SortableJS runs with forceFallback, so the drop needs a real pointer sequence that ends with pointerup.
	pointerDrag(source, getTarget) {
		const options = {
			button: 0,
			pointerId: 1,
			isPrimary: true,
			pointerType: "mouse",
			force: true,
		};

		getTarget().scrollIntoView({ block: "center" });
		source.then(($source) => {
			cy.wrap($source).trigger("pointerdown", "top", options);
			cy.wrap($source).trigger("pointermove", "center", options);
			getTarget().then(($target) => {
				cy.wrap($target).trigger("pointermove", "center", options);
				cy.wait(400);
				cy.wrap($target).trigger("pointermove", "center", options);
				cy.wait(400);
				cy.wrap($target).trigger("pointerup", "center", options);
			});
		});
		cy.wait(1000);
	}

	dragRoomToSection(roomName, sectionName) {
		this.pointerDrag(this.getRoomCard(roomName), () =>
			this.getSection(sectionName).find(RoomGroups.#groupGrid)
		);
	}

	dragRoomOntoCollapsedGroup(roomName, groupName) {
		this.pointerDrag(this.getRoomCard(roomName), () =>
			this.getGroupSection(groupName).find(
				'[data-testid="room-group-collapsed-drop"]'
			)
		);
	}

	dragRoomOntoRoom(roomName, targetRoomName) {
		this.pointerDrag(this.getRoomCard(roomName), () =>
			this.getRoomCard(targetRoomName)
		);
	}

	dragGroupOntoGroup(groupName, targetGroupName) {
		this.pointerDrag(
			this.getGroupSection(groupName).find(RoomGroups.#groupDragHandle),
			() => this.getGroupSection(targetGroupName).find(RoomGroups.#groupDragHandle)
		);
	}

	reloadRoomsOverview() {
		cy.reload();
		cy.get('[data-testid="room-grouped-overview"]').should("be.visible");
	}

	seeChangedElsewhereNotice() {
		cy.get(".v-alert.text-error")
			.find(RoomGroups.#alertMessage)
			.should("be.visible")
			.and("contain.text", "zwischenzeitlich");
	}

	seeOnboardingHint() {
		cy.get('[data-testid="room-groups-onboarding-add"]').should("be.visible");
	}

	doNotSeeOnboardingHint() {
		cy.get('[data-testid="room-groups-onboarding-add"]').should("not.exist");
	}

	clickOnboardingAddGroup() {
		cy.get('[data-testid="room-groups-onboarding-add"]').click();
	}

	chooseRoomsMenuAction(testId) {
		cy.get(RoomGroups.#roomsMenu).click();
		cy.get(`[data-testid="${testId}"]`).should("be.visible").click();
	}

	startSelection() {
		cy.get(RoomGroups.#selectionStart).should("be.enabled").click();
		cy.get(RoomGroups.#selectionCount).should("be.visible");
	}

	endSelection() {
		cy.get(RoomGroups.#selectionEnd).click();
	}

	selectAllRoomsOfSection(sectionName) {
		this.getSection(sectionName)
			.find(`${RoomGroups.#groupSelectAll} input`)
			.check({ force: true });
	}

	selectRoom(roomName) {
		this.getRoomCard(roomName)
			.find('[data-testid="room-card-select"] input')
			.check({ force: true });
	}

	seeSelectionCount(count) {
		cy.get(RoomGroups.#selectionCount).should("be.visible");
		cy.get(RoomGroups.#selectionCount)
			.invoke("text")
			.should("match", leadingCount(count));
	}

	moveSelectionTo(sectionName) {
		cy.get(RoomGroups.#selectionMove).should("be.enabled").click();
		this.chooseMoveTarget(sectionName);
		this.confirmMoveDialog();
	}

	// The toolbar stays while there are rooms; only its active selection state (count and actions) goes away.
	// The start button may sit below the undo notification, which stays open, so only its presence is checked.
	doNotSeeActiveSelection() {
		cy.get(RoomGroups.#selectionCount).should("not.exist");
		cy.get(RoomGroups.#selectionStart).should("exist");
	}

	undoLastChange() {
		// Undo is the action of the shared success notification (the same one archiving uses).
		cy.get('[data-testid="alert-action"]').first().should("be.visible").click();
		cy.wait(1000);
	}

	verifyNoErrorAlert() {
		// Success notifications (e.g. a move with undo) are expected; only error alerts count.
		cy.get(".v-alert.text-error").should("not.exist");
	}
}

export default RoomGroups;
