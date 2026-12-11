"use strict";

// kept across cy.session switches within one scenario
let rememberedRoomPath;
let roomDetailsVisitCount = 0;
const rememberedRoomIdsByKey = {};

class Rooms {
	static #pageTitle = '[data-testid="page-title"]';
	static #roomTitle = '[data-testid="room-title"]';
	static #roomNameInput = '[data-testid="room-name-input"]';
	static #roomOverviewNavigationButton = '[data-testid="sidebar-rooms"]';
	static #roomDetailFAB = '[data-testid="room-menu"]';
	static #addContentButton = '[data-testid="add-content-button"] .v-btn';
	static #createBoardButton = '[data-testid="create-board-button"]';
	static #boardLayoutDialogTitle = '[data-testid="board-layout-dialog-title"]';
	static #deletionConfirmationModalTitle = '[data-testid="confirm-dialog-title"]';
	static #modalForFileDeletion = '[data-testid="delete-file-dialog"]';
	static #confirmButtonOnModal = '[data-testid="confirm-dialog-confirm"]';
	static #importModalConfirm = '[data-testid="import-modal-confirm"]';
	static #addParticipantsModal = '[data-testid="dialog-add-participants"]';
	static #addParticipantSchool = '[data-testid="add-participant-school"]';
	static #addParticipantRole = '[data-testid="add-participant-role"]';
	static #addParticipantName = '[data-testid="add-participant-name"]';
	static #btnSubmit = '[data-testid="room-form-save-btn"]';
	static #btnAddParticipant = '[data-testid="dialog-add-participants-confirm"]';
	static #createRoom = '[data-testid="fab-add-room"] .v-btn';
	static #addParticipants = '[data-testid="fab-add-members"] .v-btn';
	static #participantTable = '[data-testid="participants-table"]';
	static #colourPickerForRoom = '[data-testid="color-swatch-red"]';
	static #inputStartDateForRoom = '[data-testid="room-start-date-input"]';
	static #inputEndDateForRoom = '[data-testid="room-end-date-input"]';
	static #videoConferenceCheckbox = '[data-testid="room-video-conference-checkbox"]';
	static #memberRowInRoomMembershipTable = '[data-testid^="kebab-menu-"]';
	static #changeRolePermissionButton =
		'[data-testid="kebab-menu-action-change-permission"]';
	static #dialogChangeRoleParticipants =
		'[data-testid="dialog-change-role-participants"]';
	static #infoTextBannerInRoomMembersTable = '[data-testid="info-text"]';
	static #firstColumnInRoomMembersTable = ".v-checkbox-btn";
	static #roomLeaveDialogBox = '[data-testid="confirm-dialog-confirm"]';
	static #dialogLeaveRoomOwner = '[data-testid="dialog-leave-room-owner"]';
	static #infoTextForAdmin = '[class="alert-text"]';
	static #modalDuplicateRoom = '[data-testid="copy-info-dialog-title"]';
	static #modalTitleDuplicateRoom = '[data-testid="dialog-title"]';
	static #copyInfoDialogTitle = '[data-testid="copy-info-dialog-title"]';
	static #cancelButtonDuplicateRoom = '[data-testid="copy-info-dialog-cancel"]';
	static #duplicateButton = '[data-testid="copy-info-dialog-confirm"]';
	static #alertMessage = '[data-testid="alert-text"]';
	static #tabRoomInvitations = '[data-testid="room-members-tab-invitations"]';
	static #tabRoomConfirmations = '[data-testid="room-members-tab-confirmations"]';
	static #tabRoomMembers = '[data-testid="room-members-tab-members"]';
	static #fabButtonInviteMembers = '[data-testid="fab-invite-members"] .v-btn';
	static #modalCreateInvitationLink = '[data-testid="dialog-invite-participants"]';
	static #inputInviteMembersDescription =
		'[data-testid="invite-participant-description-input"]';
	static #inputInviteMembersRequireConfirmation =
		'[data-testid="input-invite-participants-requires-confirmation"]';
	static #inputInviteMembersValidForExternalPersons =
		'[data-testid="input-invite-participants-valid-for-external-persons"]';
	static #modalCreateInvitationLinkSave = '[data-testid="dialog-confirm"]';
	static #CreateInvitationLinkResult = '[data-testid="share-course-result-url"]';
	static #modalCreateInvitationLinkClose = '[data-testid="dialog-cancel"]';
	static #roomInvitationsTable = '[data-testid="data-table"]';
	static #roomInvitationStatusMessage = '[data-testid="status-message"]';
	static #threeDotMenuOfRowInRoomConfirmationsTable = '[data-testid^="kebab-menu-"]';
	static #threeDotMenuConfirm = '[data-testid^="kebab-menu-confirm"]';
	static #roomRoleDropdownOverlay = ".v-overlay-container .v-list-item";
	static #roomNameInModalRoomImport = '[data-testid="import-dialog-name-input"]';
	static #infoBoxContentRestriction = '[data-testid="share-options-table-header"]';
	static #roomLockedMessage = '[data-testid="img-permission"]';
	static #btnRoomDelete = '[data-testid="kebab-menu-action-delete"]';
	static #noRoomsMessage = '[data-testid="empty-state"]';
	static #inputInviteMembersForAllSchool =
		'[data-testid="input-invite-participants-all-schools"]';
	static #inputInviteMembersFromCreatorSchool =
		'[data-testid="input-invite-participants-restricted-to-creator-school"]';
	static #threeDotMenuOptions = '[role="menuitem"]';
	static #dialogTitleLeaveRoomOwner = '[data-testid="dialog-title"]';
	static #importRoomsModalConfirm = '[data-testid="import-dialog-confirm"]';
	static #invitationLinkExpirationCheckbox =
		'[data-testid="input-invite-participants-link-expires"]';
	static #dropdownListbox = '[role="listbox"]';
	static #dropdownOptions = `${Rooms.#dropdownListbox} [role="option"]`;
	static #emptyStateInfoText = '[data-testid="empty-state-title"]';

	seeRoomsOverviewPage() {
		cy.url().should("match", /\/rooms\/?$/);
	}

	seeRoomMembersCountChipForRoom(roomName, roomMembersCount, position) {
		cy.get(`[data-testid="board-grid-item-${position}"]`)
			.should("be.visible")
			.and("contain.text", roomName);

		cy.get(`[data-testid="room--member-count-${position}"]`)
			.should("be.visible")
			.and("contain.text", roomMembersCount);
	}

	seeRoomOriginChipForRoom(roomName, originString, position) {
		cy.get(`[data-testid="board-grid-item-${position}"]`)
			.should("be.visible")
			.and("contain.text", roomName);

		cy.get(`[data-testid="room--external-school-${position}"]`)
			.should("be.visible")
			.and("contain.text", originString);
	}

	dragRoomFromPositionToPosition(roomName, fromPosition, toPosition) {
		const source = `[data-testid="board-grid-item-${fromPosition}"]`;
		const target = `[data-testid="board-grid-item-${toPosition}"]`;

		cy.get(source).should("be.visible").and("contain.text", roomName);

		cy.get(source).drag(target, { force: true });
		cy.get(target).click({ force: true });

		cy.get(target).should("contain.text", roomName);
		cy.wait(1000);
	}

	verifyRoomAtPosition(roomName, position) {
		cy.get(`[data-testid="board-grid-item-${position}"]`)
			.should("be.visible")
			.and("contain.text", roomName);
	}

	verifyNoErrorAlert() {
		cy.get(Rooms.#alertMessage).should("not.exist");
	}

	deleteElementsWithText(textSelector, roomName) {
		cy.get("body").then(($body) => {
			if ($body.find(Rooms.#noRoomsMessage).length) {
				cy.log("No rooms available to delete. Test will exit.");
				return;
			} else {
				this.findAndDeleteRooms(textSelector, roomName);
			}
		});
	}

	findAndDeleteRooms(textSelector, roomName) {
		const roomRegex = new RegExp(`^${roomName}.*$`, "i");

		cy.get(textSelector).then(($elements) => {
			const matchingElements = Cypress.$($elements).filter((_, el) =>
				roomRegex.test(Cypress.$(el).text().trim())
			);

			if (matchingElements.length > 0) {
				cy.log(`Found ${matchingElements.length} rooms matching "${roomName}"`);
				this.deleteRoom(textSelector, roomName);
			} else {
				cy.log(`No more rooms found with name "${roomName}".`);
			}
		});
	}

	deleteRoom(textSelector, roomName) {
		// open the room detail page
		cy.contains(textSelector, new RegExp(`^${roomName}.*$`, "i"))
			.scrollIntoView()
			.should("be.visible")
			.click();

		// perform deletion inside detail view
		cy.get(Rooms.#roomDetailFAB).should("be.visible").click();
		cy.get(Rooms.#btnRoomDelete).should("be.visible").click();
		cy.get(Rooms.#deletionConfirmationModalTitle).should("exist");
		cy.get(Rooms.#confirmButtonOnModal).should("be.visible").click();

		// wait for page update
		cy.wait(2000);

		// recurse until all rooms with this name are deleted
		cy.get("body").then(($body) => {
			if ($body.text().includes(roomName)) {
				this.deleteElementsWithText(textSelector, roomName);
			} else {
				cy.log(`All rooms with name "${roomName}" deleted successfully.`);
			}
		});
	}

	verifyRoomDeletion(roomNamePrefix) {
		cy.get("body").then(($body) => {
			expect(
				$body.text().includes(roomNamePrefix),
				`Rooms containing "${roomNamePrefix}" should not exist`
			).to.be.false;
		});
	}

	deleteAllRoomsWithName(roomNamePrefix) {
		cy.wait(1000);

		const deleteNext = () => {
			cy.get("body").then(($body) => {
				const titles = $body.find('[data-testid^="room--title-"]');

				// find first room that starts with the prefix
				const matchingRooms = [...titles].find((el) =>
					el.innerText.trim().startsWith(roomNamePrefix)
				);

				// nothing left -> verify and stop
				if (!matchingRooms) {
					this.verifyRoomDeletion(roomNamePrefix);
					return;
				}

				// extract index from data-testid="room--title-{index}"
				const testId = matchingRooms.getAttribute("data-testid");
				const index = testId.replace("room--title-", "");

				// open and delete the room
				cy.get(`[data-testid="room-open-button-${index}"]`)
					.should("be.visible")
					.click();

				cy.get(Rooms.#roomDetailFAB).should("be.visible").click();
				cy.get(Rooms.#btnRoomDelete).should("be.visible").click();
				cy.get(Rooms.#deletionConfirmationModalTitle).should("exist");
				cy.get(Rooms.#confirmButtonOnModal).should("be.visible").click();

				// wait for deletion to complete
				cy.wait(1500);

				// reload and continue
				cy.reload().then(() => {
					cy.wait(1000);
					deleteNext();
				});
			});
		};

		deleteNext();
	}

	seeLockIconInRoom(roomName, position) {
		const roomTitleSelector = `[data-testid="room--title-${position}"]`;
		const badgeSelector = `[data-testid="room-badge-lock-${position}"]`;

		// verify the room title by position
		cy.get(roomTitleSelector).contains(roomName).should("be.visible");

		// verify the badge (lock icon or status icon)
		cy.get(badgeSelector).should("be.visible");
	}

	clickLockedRoom(roomName, position) {
		const roomTitleSelector = `[data-testid="room--title-${position}"]`;
		const openButtonSelector = `[data-testid="room-open-button-${position}"]`;

		cy.get(roomTitleSelector).contains(roomName).should("be.visible");
		cy.get(`${roomTitleSelector}, ${openButtonSelector}`)
			.first()
			.should("be.visible")
			.click();
	}

	seeRoomNotAccessibleMessage() {
		cy.get(Rooms.#roomLockedMessage).should("be.visible");
	}

	seeContentRestrictionInfoBoxInModal() {
		cy.get(Rooms.#infoBoxContentRestriction).should("be.visible");
	}

	seeRoomNameInImportModal() {
		cy.get(Rooms.#roomNameInModalRoomImport).should("be.visible");
	}

	enterNewRoomNameInImportModal(roomName) {
		cy.get(Rooms.#roomNameInModalRoomImport).clear().type(roomName);
	}

	clickOnImportConfirmButtonInModal() {
		cy.get(
			`${Rooms.#confirmButtonOnModal}:visible, ${Rooms.#importRoomsModalConfirm}:visible, ${Rooms.#importModalConfirm}:visible`
		).click();
	}

	seeDuplicateRoomSuccessAlert() {
		cy.get(Rooms.#alertMessage).should("be.visible");
	}

	seeDuplicationModal() {
		cy.get(Rooms.#modalDuplicateRoom).should("be.visible");
	}

	seeDuplicationModalModalTitle() {
		cy.get(`${Rooms.#modalTitleDuplicateRoom}, ${Rooms.#copyInfoDialogTitle}`).should(
			"exist"
		);
	}

	clickCancelButtonOnDuplicationModal() {
		cy.get(Rooms.#cancelButtonDuplicateRoom).click();
	}

	duplicationModalShouldNotBeVisible() {
		cy.get(Rooms.#modalDuplicateRoom).should("not.exist");
	}

	clickDuplicateButtonInModal() {
		cy.get(Rooms.#duplicateButton).click();
	}

	inputDateForRoom(selector, formattedDate) {
		// here comes issue with date picker
		// it gets shovels first digit of the date
		// if we use this solution

		// cy.get(Rooms.#inputEndDateForRoom)
		// 	.type("{esc}")
		// 	.type(formattedDate);

		// so if you type 13.03.2025
		// it will be typed as 30.32.025

		cy.get(selector)
			.find("input")
			.should("exist")
			.invoke("val", formattedDate)
			.trigger("input")
			.trigger("change")
			.trigger("blur")
			.should("have.value", formattedDate);
	}

	selectEndDateForRoom() {
		const currentDate = new Date();
		//set the date which is two days later than the current day
		const nextLaterDate = new Date(currentDate);
		nextLaterDate.setDate(currentDate.getDate() + 2);

		//Get the day, month, and year of the later date
		const day = nextLaterDate.getDate();
		const month = nextLaterDate.getMonth() + 1;
		const year = nextLaterDate.getFullYear();

		//Format the date as DD.MM.YYYY
		const formattedDate = `${String(day).padStart(2, "0")}.${String(month).padStart(2, "0")}.${year}`;
		this.inputDateForRoom(Rooms.#inputEndDateForRoom, formattedDate);
	}

	selectTodayStartDateForRoom() {
		//Get today's date with the format as DD.MM.YYYY
		const today = new Date();
		const day = String(today.getDate()).padStart(2, "0");
		const month = String(today.getMonth() + 1).padStart(2, "0");
		const year = today.getFullYear();
		const formattedDate = `${day}.${month}.${year}`;
		this.inputDateForRoom(Rooms.#inputStartDateForRoom, formattedDate);
	}

	selectRoomColour() {
		cy.get(Rooms.#colourPickerForRoom).click();
	}
	navigateToRoomsOverview() {
		cy.get(Rooms.#roomOverviewNavigationButton).click();
	}

	clickOnCreateRoomFAB() {
		cy.get(Rooms.#createRoom).click();
	}

	clickOnAddParticipantsFAB() {
		cy.get(Rooms.#addParticipants).click();
	}

	showRoomCreationPage() {
		cy.get(Rooms.#pageTitle).should("exist").and("contain.text", "Raum erstellen");
	}

	showRoomEditPage(roomName) {
		cy.get(Rooms.#pageTitle).should("exist").and("contain.text", "Raum bearbeiten");
		cy.get(Rooms.#roomNameInput + ` input`).should("have.value", roomName);
	}

	fillRoomFormName(newRoomName) {
		cy.get(Rooms.#roomNameInput).type("{selectall}{backspace}{selectall}{backspace}");
		cy.get(Rooms.#roomNameInput).type(newRoomName);
	}

	submitRoom() {
		cy.get(Rooms.#btnSubmit).click();
	}

	seeRoomDetailPage(newRoomName) {
		cy.get(Rooms.#roomTitle).contains(newRoomName);
	}

	seeRoomEditParticipantsPage() {
		cy.get(Rooms.#roomTitle).should("be.visible");
		cy.wait("@room_members_api");
	}

	checkVideoConferenceCheckbox() {
		cy.get(Rooms.#videoConferenceCheckbox).find("div div input").check();
	}

	uncheckVideoConferenceCheckbox() {
		cy.get(Rooms.#videoConferenceCheckbox).find("div div input").uncheck();
	}

	seeVideoConferenceCheckboxIsChecked() {
		cy.get(Rooms.#videoConferenceCheckbox)
			.find("input[type='checkbox']")
			.should("be.checked");
	}

	seeVideoConferenceCheckboxIsUnchecked() {
		cy.get(Rooms.#videoConferenceCheckbox)
			.find("input[type='checkbox']")
			.should("not.be.checked");
	}

	navigateToRoom(roomName, position) {
		// dynamically construct the title and button selectors based on the position
		const roomTitleSelector = `[data-testid="room--title-${position}"]`;
		const openButtonSelector = `[data-testid="room-open-button-${position}"]`;

		// verify the room title by position
		cy.get(roomTitleSelector)
			.contains(roomName) // Ensure that the room title matches the room name
			.should("be.visible");

		// click the "Open" button for the room at the given position
		cy.get(openButtonSelector).click();
		cy.wait(500);
	}

	openThreeDotMenuForRoom() {
		cy.get(Rooms.#roomDetailFAB)
			.first()
			.then((btn) => {
				const menuId = btn.attr("aria-controls");
				cy.wrap(btn).click();
				cy.window().then((win) => {
					const menu = win.document.querySelector(`#${menuId}`);
					expect(menu, `Menu #${menuId} should exist`).to.not.be.null;
					const options = menu.querySelectorAll(Rooms.#threeDotMenuOptions);
					expect(
						options.length,
						"Menu should have at least 1 option"
					).to.be.at.least(1);
				});
			});
	}

	clickOnKebabMenuAction(kebabMenuAction) {
		cy.get(
			`[data-testid="kebab-menu-action-${kebabMenuAction.toLowerCase()}"]`
		).click();
	}

	seeConfirmationModalForRoomDeletion() {
		cy.get("body").then(($body) => {
			if ($body.find(Rooms.#deletionConfirmationModalTitle).length > 0) {
				cy.get(Rooms.#deletionConfirmationModalTitle).should("exist");
			} else {
				throw new Error("No confirmation modal for room deletion found.");
			}
		});
	}

	seeConfirmationModalForFileDeletion() {
		cy.get(Rooms.#modalForFileDeletion).should("exist");
	}

	seeModalForAddParticipants() {
		cy.get(Rooms.#addParticipantsModal).should("exist");
	}

	// The following code finds and clicks the dialog with the highest z-index value.
	// - First, it collects all the dialog elements.
	// - It then sorts the dialogs in descending order based on their z-index, so the dialog on top (with the highest z-index) comes first.
	// - If there is only one dialog, it will automatically be selected as the highest.
	// - The script then clicks on the dialog with the highest z-index, ensuring that the most visible dialog is interacted with.
	clickDeleteInConfirmationModal() {
		cy.get(Rooms.#confirmButtonOnModal).first().click();
	}

	roomIsVisibleOnOverviewPage(roomName) {
		cy.contains(roomName).should("exist");
	}

	roomIsNotVisibleOnOverviewPage(roomName) {
		cy.contains(roomName).should("not.exist");
	}

	reloadRoomDetailPageAndWaitForRoom() {
		cy.intercept({ method: "GET", pathname: /^\/api\/v3\/rooms\/[0-9a-f]{24}$/ }).as(
			"reloadedRoomDetails"
		);
		cy.reload();
		cy.wait("@reloadedRoomDetails").its("response.statusCode").should("eq", 200);
	}

	seeExactRoomTitleOnDetailPage(roomName) {
		cy.get(Rooms.#roomTitle).should(($title) => {
			expect($title.text().trim()).to.eq(roomName);
		});
	}

	seeExactRoomTitlesOnOverview(expectedRoomName, absentRoomName) {
		cy.get('[data-testid^="room--title-"]').should(($titles) => {
			const roomTitles = [...$titles].map((title) => title.textContent.trim());
			expect(roomTitles).to.include(expectedRoomName);
			expect(roomTitles).not.to.include(absentRoomName);
		});
	}

	rememberCurrentRoomUrl() {
		cy.location("pathname")
			.should("match", /^\/rooms\/[0-9a-f]{24}$/)
			.then((pathname) => {
				rememberedRoomPath = pathname;
			});
	}

	rememberCurrentRoomAs(key) {
		cy.location("pathname")
			.should("match", /^\/rooms\/[0-9a-f]{24}$/)
			.then((pathname) => {
				rememberedRoomIdsByKey[key] = pathname.split("/").pop();
			});
	}

	getRememberedRoomId(key) {
		const roomId = rememberedRoomIdsByKey[key];
		expect(roomId, `remembered room '${key}'`).to.be.a("string");
		return roomId;
	}

	openRememberedRoom(key) {
		cy.then(() => {
			const roomId = this.getRememberedRoomId(key);
			const alias = `roomDetailsApi${++roomDetailsVisitCount}`;
			cy.intercept({ method: "GET", pathname: `/api/v3/rooms/${roomId}` }).as(
				alias
			);
			cy.visit(`/rooms/${roomId}`);
			cy.wait(`@${alias}`).its("response.statusCode").should("eq", 200);
		});
	}

	// Calls the API directly to verify the server-side permission check independently of the hidden UI controls.
	createBoardInRememberedRoomViaApiAndExpectStatus(key, expectedStatusCode) {
		cy.then(() => {
			const roomId = this.getRememberedRoomId(key);
			cy.request({
				method: "POST",
				url: "/api/v3/boards",
				body: {
					title: "CypressAut API Permission Board",
					parentId: roomId,
					parentType: "room",
					layout: "columns",
				},
				failOnStatusCode: false,
			}).then((response) => {
				expect(response.status, "create board status").to.eq(expectedStatusCode);
				if (response.status === 201) {
					cy.request({
						method: "DELETE",
						url: `/api/v3/boards/${response.body.id}`,
					})
						.its("status")
						.should("eq", 204);
				}
			});
		});
	}

	deleteRememberedRoomViaApi(key) {
		cy.then(() => {
			const roomId = this.getRememberedRoomId(key);
			cy.request({ method: "DELETE", url: `/api/v3/rooms/${roomId}` })
				.its("status")
				.should("eq", 204);
		});
	}

	visitRememberedRoomUrlAndExpectStatus(expectedStatusCode) {
		cy.then(() => {
			expect(rememberedRoomPath, "remembered room url").to.be.a("string");
			const roomId = rememberedRoomPath.split("/").pop();
			// intercepts stay active for the whole test, so each visit needs its own alias
			const alias = `roomDetailsApi${++roomDetailsVisitCount}`;
			cy.intercept({ method: "GET", pathname: `/api/v3/rooms/${roomId}` }).as(
				alias
			);
			cy.visit(rememberedRoomPath);
			cy.wait(`@${alias}`)
				.its("response.statusCode")
				.should("eq", expectedStatusCode);
		});
	}

	doNotSeeRoomTitle() {
		cy.get(Rooms.#roomTitle).should("not.exist");
	}

	reloadRoomsOverviewAndWaitForRoomsList() {
		// a list request from the preceding navigation may still be in flight and gets aborted by the reload,
		// so wait for any successful list response that arrives after the reload instead of the first match
		const state = { reloaded: false, loaded: false };
		cy.intercept({ method: "GET", pathname: "/api/v3/rooms" }, (req) => {
			req.continue((res) => {
				if (state.reloaded && res.statusCode === 200) {
					state.loaded = true;
				}
			});
		});
		cy.then(() => {
			state.reloaded = true;
		});
		cy.reload();
		cy.wrap(state, { timeout: 20000 }).its("loaded").should("eq", true);
	}

	seeSchoolOfParticipant(participantSchool) {
		cy.get(Rooms.#addParticipantSchool).contains(participantSchool).should("exist");
	}

	fillParticipantFormSchool(participantSchool) {
		cy.get(Rooms.#addParticipantSchool)
			.type("{selectall}{backspace}")
			.type(participantSchool);
		cy.get(Rooms.#dropdownListbox, { timeout: 10000 }).should("be.visible");
		cy.get(Rooms.#dropdownOptions).contains(participantSchool).click();
		cy.get(Rooms.#dropdownListbox).should("not.exist");
	}

	selectParticipantSchool() {
		cy.get(Rooms.#addParticipantSchool).should("be.visible").click();
		cy.get(Rooms.#dropdownListbox, { timeout: 10000 }).should("be.visible");
		cy.get(Rooms.#dropdownOptions)
			.should("have.length.greaterThan", 0)
			.first()
			.click();
		cy.get(Rooms.#dropdownListbox).should("not.exist");
	}

	seeRoleOfParticipant(participantRole) {
		cy.get(Rooms.#addParticipantRole).contains(participantRole);
	}

	notSeeRoleOfParticipant(participantRole) {
		cy.get(Rooms.#addParticipantRole).contains(participantRole).should("not.exist");
	}

	fillParticipantFormName(participantName) {
		cy.get(Rooms.#addParticipantName).type(participantName);
	}

	selectParticipantName() {
		cy.get(Rooms.#addParticipantName).should("be.visible").type("{downArrow}{enter}");
		cy.get(Rooms.#addParticipantsModal).find("h2, .v-card-title").first().click();
		cy.get(Rooms.#dropdownListbox).should("not.exist");
	}

	addParticipant() {
		cy.get(Rooms.#btnAddParticipant).click();
		cy.wait(500);
	}

	// This method performs a specified action from the kebab menu for a given participant.
	// - It accepts a participant name and an action (such as "remove-member" or "change-permission").
	// - The participant's row in the table is located based on the provided name.
	// - The corresponding kebab menu for that participant is clicked.
	// - The specified action is performed by clicking on the appropriate option in the kebab menu.
	performKebabMenuActionOnParticipantInRoomMembershipTable(
		kebabMenuAction,
		participantName
	) {
		cy.get(Rooms.#participantTable)
			.contains("td", participantName)
			.parents("tr")
			.within(() => {
				cy.get(Rooms.#memberRowInRoomMembershipTable).click();
			});
		cy.get(
			`[data-testid="kebab-menu-action-${kebabMenuAction.toLowerCase()}"]`
		).click();
	}

	seeParticipantInList(participantName) {
		cy.get(Rooms.#participantTable).contains(participantName);
	}

	notSeeParticipantInList(participantName) {
		cy.get(Rooms.#participantTable).should("not.contain", participantName);
	}
	openAddContentMenu() {
		cy.get(Rooms.#addContentButton).click();
	}

	openCreateBoardDialog() {
		this.openAddContentMenu();
		// With the board import enabled, the button opens a menu and not the board layout dialog.
		cy.get(`${Rooms.#createBoardButton}, ${Rooms.#boardLayoutDialogTitle}`).then(
			($elements) => {
				if ($elements.is(Rooms.#createBoardButton)) {
					cy.get(Rooms.#createBoardButton).click();
				}
			}
		);
	}

	clickOnThreeDotMenuToEditUser(participantName) {
		cy.contains("td", participantName)
			.parent()
			.within(() => {
				cy.get(Rooms.#memberRowInRoomMembershipTable).click();
			});
	}

	isChangeRolePermissionButtonVisible() {
		cy.get(Rooms.#changeRolePermissionButton).should("be.visible");
	}

	clickOnButtonActionMenuInSubMenu(buttonAction) {
		var buttonAction = buttonAction.replace(/ /g, "-");
		cy.get(`[data-testid="kebab-menu-action-${buttonAction.toLowerCase()}"]`).click();
	}

	isChangeRolePermissionDialogVisible() {
		cy.get(Rooms.#dialogChangeRoleParticipants).should("be.visible");
	}

	changeRoleOfTheUser(role) {
		cy.get(`[data-testid="change-role-option-${role}"]`).click();
	}
	isChangedRoleVisible(role) {
		cy.get(`[data-testid="change-role-option-${role}"]`)
			.find("input[type='radio']")
			.should("be.checked");
	}

	confirmChangeRoleModalActions(buttonAction, roleType) {
		cy.get(
			`[data-testid="change-${roleType.toLowerCase()}-${buttonAction.toLowerCase()}-btn"]`
		).click();
		cy.wait(500);
	}

	isRoomLeaveDialogBoxVisible() {
		cy.get(
			`${Rooms.#roomLeaveDialogBox}:visible, ${Rooms.#dialogTitleLeaveRoomOwner}:visible, ${Rooms.#dialogLeaveRoomOwner} :visible`
		).should("exist");
	}

	clickOnActionButtonForRoomLeave(buttonAction) {
		cy.get(`[data-testid="confirm-dialog-${buttonAction.toLowerCase()}"]`).click();
		cy.wait("@rooms_api");
		cy.get(Rooms.#emptyStateInfoText)
			.contains("Aktuell gibt es keine Räume")
			.should("be.visible")
			.and("exist");
	}

	isParticipantNotVisible(participantName) {
		cy.get(Rooms.#participantTable)
			.contains("td", participantName)
			.should("not.exist");
	}

	isParticipantVisible(participantName) {
		cy.get(Rooms.#participantTable).contains("td", participantName).should("exist");
	}

	doNotSeeOptionsInMenu(optionsString) {
		// this line done following things:
		// - first remove brackets and quotes if passed
		// - second split into an array based on ", "
		// - and in the last trim spaces
		const options = optionsString
			.replace(/[\[\]"]/g, "")
			.split(", ")
			.map((opt) => opt.trim());
		options.forEach((option) => {
			cy.get(`[data-testid="kebab-menu-action-${option}"]`).should("not.exist");
		});
	}

	doNotSeeFabAddMember() {
		cy.get(Rooms.#addParticipants).should("not.exist");
	}

	doNotSeeInfoTextBanner() {
		cy.get(Rooms.#infoTextBannerInRoomMembersTable).should("not.exist");
	}

	doNotSeeFirstColumnInRoomMembersTable() {
		cy.get(Rooms.#firstColumnInRoomMembersTable).should("not.exist");
	}

	doNotSeeLastColumnInRoomMembersTable() {
		cy.contains("th", "Aktionen").should("not.exist");
	}

	seeFabCreateRoomBoard() {
		cy.get(Rooms.#addContentButton).should("exist").should("be.visible");
	}

	doNotSeeFabCreateRoomBoard() {
		cy.get(Rooms.#roomTitle).should("be.visible");
		cy.get(Rooms.#addContentButton).should("not.exist");
	}

	confirmChangeRoleAndWaitForUpdate() {
		cy.intercept({
			method: "PATCH",
			pathname: /\/api\/v3\/rooms\/[0-9a-f]{24}\/members\/roles$/,
		}).as("changeRoomRoleApi");
		cy.get('[data-testid="change-role-confirm-btn"]').click();
		cy.wait("@changeRoomRoleApi").its("response.statusCode").should("eq", 200);
	}

	seeFabAddMember() {
		cy.get(Rooms.#addParticipants).should("exist");
	}

	seeInfoTextBannerForAddingMembersIncludingExternalTeachers() {
		cy.get(Rooms.#infoTextBannerInRoomMembersTable).should("be.visible");
		cy.get(Rooms.#infoTextBannerInRoomMembersTable).should(
			"contain.text",
			"Füge Mitglieder zum Raum hinzu. Lernbegleitende anderer Schulen können hinzugefügt werden"
		);
	}

	seeFirstColumnInRoomMembersTable() {
		cy.get(Rooms.#firstColumnInRoomMembersTable).should("exist");
	}

	seeLastColumnInRoomMembersTable() {
		cy.contains("th", "Aktionen").should("exist");
	}

	seeInfoTextForAdmin() {
		cy.get(Rooms.#infoTextForAdmin)
			.should("be.visible")
			.should("contain.text", "Besitzen")
			.and("contain.text", "übertragen");
	}

	selectRoomRoleFromDropdownMenu(participantRole) {
		cy.get(Rooms.#addParticipantRole).click();
		cy.get(Rooms.#roomRoleDropdownOverlay)
			.contains(participantRole)
			.should("be.visible")
			.click();
		cy.get(Rooms.#roomRoleDropdownOverlay).should("not.exist");
		cy.get(Rooms.#addParticipantRole).should("contain", participantRole);
	}

	clickOnTabRoomInvitations() {
		cy.get(Rooms.#tabRoomInvitations).should("be.visible").click();
	}

	clickOnTabRoomConfirmations() {
		cy.get(Rooms.#tabRoomConfirmations).should("be.visible").click();
	}

	clickOnTabRoomMembers() {
		cy.get(Rooms.#tabRoomMembers).should("be.visible").click();
	}

	clickOnInviteParticipantsFAB() {
		cy.get(Rooms.#fabButtonInviteMembers).click();
	}

	seeCreateInvitationLinkModal() {
		cy.get(Rooms.#modalCreateInvitationLink).should("be.visible");
	}

	fillInvitationFormDescription(newDescription) {
		cy.get(Rooms.#inputInviteMembersDescription).clear().type(newDescription);
	}

	uncheckInvitationFormRequireConfirmation() {
		cy.get(Rooms.#inputInviteMembersRequireConfirmation)
			.find('[type="checkbox"]')
			.uncheck();
	}

	selectInvitationLinkSchoolScope(schoolScope) {
		const normalizedInput = schoolScope
			.toLowerCase()
			.replace(/[\s\-_]+/g, "")
			.trim();

		let selector;

		switch (true) {
			case normalizedInput.includes("all"):
				selector = Rooms.#inputInviteMembersForAllSchool;
				break;
			case normalizedInput.includes("creator") ||
				normalizedInput.includes("school") ||
				normalizedInput === "":
				selector = Rooms.#inputInviteMembersFromCreatorSchool;
				break;
			default:
				throw new Error(
					`Invalid school scope: "${schoolScope}". ` +
						`Expected variations of "all schools" or "creator school". ` +
						`Examples: "all-schools", "All Schools", "creator-school", "Creator School"`
				);
		}

		cy.get(selector)
			.find('input[type="radio"]')
			.then((radioBtn) => {
				if (!radioBtn.is(":checked")) {
					cy.wrap(radioBtn).check().should("be.checked");
				}
			});
	}

	setExternalPersonOptionForInvitationLink(action) {
		const desiredState = action === "check";
		cy.get(Rooms.#inputInviteMembersValidForExternalPersons)
			.find('[type="checkbox"]')
			.then(($checkbox) => {
				const actualState = $checkbox.is(":checked");
				if (actualState !== desiredState) {
					cy.wrap($checkbox)[desiredState ? "check" : "uncheck"]();
				}
			});
	}

	checkInvitationFormRequireConfirmation() {
		cy.get(Rooms.#inputInviteMembersRequireConfirmation)
			.find('[type="checkbox"]')
			.check();
	}

	clickInvitationFormSave() {
		cy.get(Rooms.#modalCreateInvitationLinkSave).click();
	}

	seeLinkUrlInInvitationForm() {
		cy.get(Rooms.#CreateInvitationLinkResult).should("be.visible");
	}

	saveTheLinkUrlInInvitationForm() {
		cy.get(Rooms.#CreateInvitationLinkResult)
			.find("input")
			.invoke("attr", "value")
			.then((value) => {
				cy.wrap(value).as("roomInvitationLinkUrl");
			});
	}

	clickInvitationFormClose() {
		cy.get(Rooms.#modalCreateInvitationLinkClose).click();
	}

	seeInvitationLinkInList(linkDescription) {
		cy.get(Rooms.#roomInvitationsTable).contains(linkDescription);
	}

	useSavedLinkUrl() {
		cy.get("@roomInvitationLinkUrl").then((roomInvitationLinkUrl) => {
			cy.visit(roomInvitationLinkUrl);
		});
	}

	seeLinkInvitationStatusMessage() {
		cy.get(Rooms.#roomInvitationStatusMessage).should("be.visible");
	}

	seeUserInConfirmationsTable(userName) {
		cy.get(Rooms.#roomInvitationsTable).contains(userName);
	}

	notSeeUserInConfirmationsTable(userName) {
		cy.get(Rooms.#roomInvitationsTable).should("not.contain", userName);
	}

	clickOnThreeDotMenuForUserInConfirmationsTable(userName) {
		cy.contains("td", userName)
			.parent()
			.within(() => {
				cy.get(Rooms.#threeDotMenuOfRowInRoomConfirmationsTable).click();
			});
	}

	clickConfirmButtonInThreeDotMenu() {
		cy.get(Rooms.#threeDotMenuConfirm).should("be.visible");
		cy.get(Rooms.#threeDotMenuConfirm).click();
	}

	seeDefaultReadPermissionOfTheUser(participantName) {
		cy.get(Rooms.#participantTable)
			.contains("td", participantName)
			.parent()
			.should("contain", "Lesen");
	}

	seeSpeedDialOptions(options) {
		const buttonName = options.split(/,|and/).map((option) => option.trim());
		buttonName.forEach((buttonName) => {
			cy.get(`[data-testid="fab-${buttonName}-icon-btn"]`).should("be.visible");
		});
	}

	clickOnSpeedDialOption(option) {
		cy.get(`[data-testid="fab-${option}-icon-btn"]`).should("be.visible").click();
		cy.wait(500);
	}

	verifyLinkExpirationInInvitationDialog(linkExpirationAction) {
		cy.get(Rooms.#invitationLinkExpirationCheckbox)
			.find('[type="checkbox"]')
			.should(linkExpirationAction === "check" ? "be.checked" : "not.be.checked");
	}

	doNotSeeSpeedDialOptions(options) {
		const buttonName = options.split(/,|and/).map((option) => option.trim());
		buttonName.forEach((buttonName) => {
			cy.get(`[data-testid="fab-${buttonName}-icon-btn"]`).should("not.exist");
		});
	}
}
export default Rooms;
