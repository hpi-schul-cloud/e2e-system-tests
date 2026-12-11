@unstable_test
@room_grouping
@group-F

# Requires FEATURE_ROOM_GROUPING_ENABLED=true. Move to @stable_test/@regression_test once the flag is enabled on the test environments.

Feature: Rooms - Move a whole room group with the selection and arrange "Nicht gruppiert"

    As a user, I want to select all rooms of a group at once, move them with the toolbar and place and collapse "Nicht gruppiert" like a group, and find all of it again after reloading.

    Scenario Outline: Select a group, move it with the toolbar, collapse and reorder "Nicht gruppiert" (SVSDEV-596, SVSDEV-582)

        Given I am logged in as a '<teacher1>' at '<namespace>'
        Given no room groups or preferences are left over from earlier test runs
        Given a room named 'CypressAut Group Room A' exists
        Given a room named 'CypressAut Group Room B' exists
        Given a room named 'CypressAut Group Room C' exists
        When I go to rooms overview
        Given a room group named 'CypressAut Informatik' exists
        Given a room group named 'CypressAut Deutsch' exists
        When I move the room 'CypressAut Group Room A' to section 'CypressAut Informatik' using the room menu
        When I move the room 'CypressAut Group Room B' to section 'CypressAut Informatik' using the room menu

        # SVSDEV-596: the group checkbox selects all its rooms, the toolbar moves them together
        When I start selecting rooms
        When I select all rooms of section 'CypressAut Informatik'
        Then I see '2' selected rooms
        When I move the selected rooms to section 'CypressAut Deutsch'
        Then I do not see the room selection
        Then I see the room group 'CypressAut Informatik' is empty
        Then I see the room 'CypressAut Group Room A' in section 'CypressAut Deutsch'
        Then I see the room 'CypressAut Group Room B' in section 'CypressAut Deutsch'

        # SVSDEV-582: "Nicht gruppiert" can be collapsed and a group can be placed above it
        Then I see the ungrouped rooms above all groups
        When I toggle the ungrouped rooms
        Then I see the ungrouped rooms are collapsed
        When I move the room group 'CypressAut Informatik' above the ungrouped rooms using its menu
        Then I see the room group 'CypressAut Informatik' above the ungrouped rooms

        # both are saved
        When I reload the rooms overview
        Then I see the room group 'CypressAut Informatik' above the ungrouped rooms
        Then I see the ungrouped rooms are collapsed
        Then I see the room 'CypressAut Group Room A' in section 'CypressAut Deutsch'
        Then I see the room 'CypressAut Group Room B' in section 'CypressAut Deutsch'
        Then I do not see an error alert on the rooms overview

        # post-condition: expand "Nicht gruppiert" again (saved per user); deleting the group above it puts it back on top
        When I toggle the ungrouped rooms
        Then I see the ungrouped rooms are expanded
        When I choose 'delete' in the menu of room group 'CypressAut Informatik'
        When I confirm the delete group dialog
        When I choose 'delete' in the menu of room group 'CypressAut Deutsch'
        When I confirm the delete group dialog
        Then I delete all rooms whose names start with 'CypressAut Group Room'

        @localhost_test
        Examples:
            | teacher1    | namespace |
            | teacher1_lh | localhost |

        @school_api_test
        @staging_test
        Examples:
            | teacher1     | namespace |
            | teacher1_nbc | nbc       |
