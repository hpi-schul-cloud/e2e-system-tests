const { When, Then, Given } = require("@badeball/cypress-cucumber-preprocessor");
import RoomGroups from "../../pages/rooms/pageRoomGroups";

const roomGroups = new RoomGroups();

// Every group the grouping features create starts with this prefix, so a reset can remove exactly those.
const testGroupPrefix = "CypressAut";

// Long names keep the prefix too, so a group left behind by a failed run is still removed by the reset.
const longName = (length) =>
	`${testGroupPrefix} `.padEnd(Number(length), "G").slice(0, Number(length));

const authHeaders = () =>
	cy.getCookie("jwt").then((cookie) => ({ Authorization: `Bearer ${cookie.value}` }));

// Deletes one test group after the other; each deletion returns the arrangement with its next revision.
const deleteTestGroups = (headers, arrangement) => {
	const leftover = arrangement.groups.find((group) =>
		group.name.startsWith(testGroupPrefix)
	);
	if (!leftover) return cy.wrap(arrangement, { log: false });

	return cy
		.request({
			method: "DELETE",
			url: `/api/v3/room-arrangements/me/groups/${leftover.id}`,
			headers,
			body: { expectedRevision: arrangement.revision },
		})
		.then(({ body }) => deleteTestGroups(headers, body));
};

When("I click on Add group on the rooms overview", () => {
	roomGroups.clickAddGroup();
});

When("I enter the group name {string}", (groupName) => {
	roomGroups.enterGroupName(groupName);
});

When("I enter a group name with {string} characters", (length) => {
	roomGroups.enterGroupName(longName(length));
});

When("I confirm the group name dialog", () => {
	roomGroups.confirmGroupNameDialog();
});

When("I cancel the group name dialog", () => {
	roomGroups.cancelGroupNameDialog();
});

Then("I cannot confirm the group name dialog", () => {
	roomGroups.confirmIsRejectedWithError();
});

Then("I see an error for the group name", () => {
	roomGroups.seeGroupNameError();
});

Then("the group name dialog is closed", () => {
	roomGroups.seeNameDialogClosed();
});

Given("a room group named {string} exists", (groupName) => {
	roomGroups.clickAddGroup();
	roomGroups.enterGroupName(groupName);
	roomGroups.confirmGroupNameDialog();
	roomGroups.seeGroup(groupName);
});

Then("I see the room group {string}", (groupName) => {
	roomGroups.seeGroup(groupName);
});

Then("I see a room group with {string} characters", (length) => {
	roomGroups.seeGroup(longName(length));
});

Then("I do not see the room group {string}", (groupName) => {
	roomGroups.doNotSeeGroup(groupName);
});

Then("I see the room group {string} is empty", (groupName) => {
	roomGroups.seeGroupIsEmpty(groupName);
});

Then(
	"I see the room group {string} at group position {string}",
	(groupName, position) => {
		roomGroups.seeGroupAtPosition(groupName, position);
	}
);

Then("I see the ungrouped rooms above all groups", () => {
	roomGroups.seeUngroupedBeforeAllGroups();
});

When(
	"I choose {string} in the menu of the room group with {string} characters",
	(action, length) => {
		roomGroups.openGroupMenu(longName(length));
		roomGroups.clickGroupMenuAction(action);
	}
);

Then("I do not see a room group with {string} characters", (length) => {
	roomGroups.doNotSeeGroup(longName(length));
});

When("I choose {string} in the menu of room group {string}", (action, groupName) => {
	roomGroups.openGroupMenu(groupName);
	roomGroups.clickGroupMenuAction(action);
});

Then("I see the dialog to delete a room group", () => {
	roomGroups.seeDeleteDialog();
});

Then("I do not see the dialog to delete a room group", () => {
	roomGroups.doNotSeeDeleteDialog();
});

When("I check do not ask again in the delete group dialog", () => {
	roomGroups.checkDoNotAskAgain();
});

When("I confirm the delete group dialog", () => {
	roomGroups.confirmDeleteDialog();
});

When("I cancel the delete group dialog", () => {
	roomGroups.cancelDeleteDialog();
});

When("I toggle the room group {string}", (groupName) => {
	roomGroups.toggleGroup(groupName);
});

Then("I see the room group {string} is collapsed", (groupName) => {
	roomGroups.seeGroupCollapsed(groupName);
});

Then("I see the room group {string} is expanded", (groupName) => {
	roomGroups.seeGroupExpanded(groupName);
});

When("I toggle the ungrouped rooms", () => {
	roomGroups.toggleGroup("Ungrouped");
});

Then("I see the ungrouped rooms are collapsed", () => {
	roomGroups.seeGroupCollapsed("Ungrouped");
});

Then("I see the ungrouped rooms are expanded", () => {
	roomGroups.seeGroupExpanded("Ungrouped");
});

When(
	"I move the room group {string} above the ungrouped rooms using its menu",
	(groupName) => {
		roomGroups.moveGroupAboveUngrouped(groupName);
	}
);

Then("I see the room group {string} above the ungrouped rooms", (groupName) => {
	roomGroups.seeGroupAboveUngrouped(groupName);
});

Then("I see the room group {string} shows {string} rooms", (groupName, count) => {
	roomGroups.seeGroupRoomCount(groupName, count);
});

Then("I see the room {string} in section {string}", (roomName, sectionName) => {
	roomGroups.seeRoomInSection(roomName, sectionName);
});

Then("I do not see the room {string} in section {string}", (roomName, sectionName) => {
	roomGroups.doNotSeeRoomInSection(roomName, sectionName);
});

Then("I see the room {string} exactly once on the rooms overview", (roomName) => {
	roomGroups.seeRoomExactlyOnce(roomName);
});

Then(
	"I see the room {string} at position {string} in section {string}",
	(roomName, position, sectionName) => {
		roomGroups.seeRoomAtPositionInSection(roomName, position, sectionName);
	}
);

When(
	"I move the room {string} to section {string} using the room menu",
	(roomName, sectionName) => {
		roomGroups.openRoomCardMenu(roomName);
		roomGroups.clickRoomCardMenuAction("move-to-group");
		roomGroups.chooseMoveTarget(sectionName);
		roomGroups.confirmMoveDialog();
	}
);

When("I choose {string} in the menu of room {string}", (action, roomName) => {
	roomGroups.openRoomCardMenu(roomName);
	roomGroups.clickRoomCardMenuAction(action);
});

When("I drag the room {string} into section {string}", (roomName, sectionName) => {
	roomGroups.dragRoomToSection(roomName, sectionName);
});

When(
	"I drag the room {string} onto the collapsed room group {string}",
	(roomName, groupName) => {
		roomGroups.dragRoomOntoCollapsedGroup(roomName, groupName);
	}
);

When("I drag the room {string} onto the room {string}", (roomName, targetRoomName) => {
	roomGroups.dragRoomOntoRoom(roomName, targetRoomName);
});

When(
	"I drag the room group {string} onto the room group {string}",
	(groupName, targetGroupName) => {
		roomGroups.dragGroupOntoGroup(groupName, targetGroupName);
	}
);

// Clean-up only runs at the end of a passing scenario, and the test account is shared between runs. A failed run
// would leave its groups (duplicate names are rejected) and its preferences behind, so every grouping scenario
// starts by removing test-owned groups through the API. Groups of the user that do not carry the prefix stay.
Given("no room groups or preferences are left over from earlier test runs", () => {
	authHeaders().then((headers) => {
		cy.request({ url: "/api/v3/room-arrangements/me", headers })
			.then(({ body }) => deleteTestGroups(headers, body))
			.then((arrangement) => {
				const { confirmGroupDeletion, ungroupedCollapsed } = arrangement;
				if (confirmGroupDeletion && !ungroupedCollapsed) return;

				cy.request({
					method: "PATCH",
					url: "/api/v3/room-arrangements/me/preferences",
					headers,
					body: {
						expectedRevision: arrangement.revision,
						confirmGroupDeletion: true,
						ungroupedCollapsed: false,
					},
				});
			});
	});
});

// "Do not ask again" is a saved preference without a way back in the UI (SVSDEV-583), so later tests that
// expect the delete dialog need it switched on again through the API.
When("the confirmation for deleting room groups is switched on again", () => {
	cy.getCookie("jwt").then((cookie) => {
		const headers = { Authorization: `Bearer ${cookie.value}` };

		cy.request({ url: "/api/v3/room-arrangements/me", headers }).then(({ body }) => {
			cy.request({
				method: "PATCH",
				url: "/api/v3/room-arrangements/me/preferences",
				headers,
				body: { expectedRevision: body.revision, confirmGroupDeletion: true },
			});
		});
	});
});

When("I reload the rooms overview", () => {
	roomGroups.reloadRoomsOverview();
});

Then("I do not see an error alert on the rooms overview", () => {
	roomGroups.verifyNoErrorAlert();
});

// Simulates a change from another device: a separate API client with its own (fresh) revision changes the group
// while the open page still holds the older revision.
When(
	"on another device the room group {string} is renamed to {string}",
	(groupName, newName) => {
		cy.getCookie("jwt").then((cookie) => {
			const headers = { Authorization: `Bearer ${cookie.value}` };

			cy.request({ url: "/api/v3/room-arrangements/me", headers }).then(
				({ body }) => {
					const group = body.groups.find((g) => g.name === groupName);

					cy.request({
						method: "PATCH",
						url: `/api/v3/room-arrangements/me/groups/${group.id}`,
						headers,
						body: { expectedRevision: body.revision, name: newName },
					});
				}
			);
		});
	}
);

Then("I see a notice that the room groups were changed in the meantime", () => {
	roomGroups.seeChangedElsewhereNotice();
});

Then("I see the hint to start grouping rooms", () => {
	roomGroups.seeOnboardingHint();
});

Then("I do not see the hint to start grouping rooms", () => {
	roomGroups.doNotSeeOnboardingHint();
});

When("I add a group from the hint to start grouping rooms", () => {
	roomGroups.clickOnboardingAddGroup();
});

When("I collapse all room groups from the rooms menu", () => {
	roomGroups.chooseRoomsMenuAction("rooms-menu-collapse-all-groups");
});

When("I expand all room groups from the rooms menu", () => {
	roomGroups.chooseRoomsMenuAction("rooms-menu-expand-all-groups");
});

When("I start selecting rooms", () => {
	roomGroups.startSelection();
});

When("I select all rooms of section {string}", (sectionName) => {
	roomGroups.selectAllRoomsOfSection(sectionName);
});

When("I select the room {string}", (roomName) => {
	roomGroups.selectRoom(roomName);
});

Then("I see {string} selected rooms", (count) => {
	roomGroups.seeSelectionCount(count);
});

When("I move the selected rooms to section {string}", (sectionName) => {
	roomGroups.moveSelectionTo(sectionName);
});

Then("I do not see the room selection", () => {
	roomGroups.doNotSeeActiveSelection();
});

When("I undo the last change on the rooms overview", () => {
	roomGroups.undoLastChange();
});

When("I watch for changes to the room arrangement", () => {
	cy.intercept({
		method: /^(POST|PATCH|PUT|DELETE)$/,
		url: "**/api/v3/room-arrangements/**",
	}).as("arrangementWrite");
	cy.intercept({ method: "PATCH", url: "**/api/v3/rooms" }).as("legacyRoomMove");
});

Then("no change to the room arrangement was sent", () => {
	cy.wait(500);
	cy.get("@arrangementWrite.all").should("have.length", 0);
	cy.get("@legacyRoomMove.all").should("have.length", 0);
});

When("I scroll through the rooms overview", () => {
	cy.scrollTo("bottom", { duration: 400, ensureScrollable: false });
	cy.scrollTo("top", { duration: 400, ensureScrollable: false });
});

When("I open and close the menu of room group {string}", (groupName) => {
	roomGroups.openGroupMenu(groupName);
	cy.get("body").type("{esc}");
});

When("I open and cancel the move dialog of room {string}", (roomName) => {
	roomGroups.openRoomCardMenu(roomName);
	roomGroups.clickRoomCardMenuAction("move-to-group");
	cy.get('[data-testid="room-move-dialog-cancel"]').click();
});

When("I select and deselect the room {string}", (roomName) => {
	roomGroups.selectRoom(roomName);
	roomGroups
		.getRoomCard(roomName)
		.find('[data-testid="room-card-select"] input')
		.uncheck({ force: true });
});

When("I leave the room selection", () => {
	roomGroups.endSelection();
});
