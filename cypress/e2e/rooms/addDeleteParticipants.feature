@regression_test
@stable_test
@schedule_run
@group-A
@pre_check_test
@prio_0_staging
Feature: Rooms - Add and delete participants

    As a teacher, I want to add and delete participants in the room.

    Scenario Outline: Teacher adds participants and deletes participants

        # pre-condition: teachers logged in
        Given I am logged in as a '<teacher_2>' at '<namespace>'
        Given I am logged in as a '<teacher_1>' at '<namespace>'

        # pre-condition: first teacher creating a new room
        When I go to rooms overview
        When I click on FAB to create new room
        Then I see room creation page
        When I enter the room name '<room_name>'
        When I click on the button Save room
        Then I see the detail page of room '<room_name>'

        # first teacher is able to add participants
        Then I see the detail page of room '<room_name>'
        When I click on three dot menu in room page
        When I select the three dot menu action 'room-members'
        Then I see the page Edit participants of room '<room_name>'
        When I click on FAB to add participants
        Then I see speed dial options 'select-from-directory, add-external-person'
        When I click on button 'select-from-directory' from speed dial option
        Then I see modal Add participants
        Then I see school '<school_name>' in dropdown School
        When I select '<role_name>' in dropdown Role
        Then I see role '<role_name>' in dropdown Role
        When I enter '<participant_name>' in dropdown Name
        When I select the first name from the dropdown
        When I click on the button Add participant
        Then I see '<participant_name>' in the room participants list

        # newly added second teacher can see the room
        Given I am logged in as a '<teacher_2>' at '<namespace>'
        When I go to rooms overview
        Then I see '<room_name>' on room overview page

        # first teacher is able to delete participants
        Given I am logged in as a '<teacher_1>' at '<namespace>'
        When I go to rooms overview
        When I click on button Open to go to room '<room_name>' at position '0'
        Then I see the detail page of room '<room_name>'
        When I click on three dot menu in room page
        When I select the three dot menu action 'room-members'
        Then I see the page Edit participants of room '<room_name>'
        Then I see '<participant_name>' in the room participants list
        When I click on 'remove-member' button in the participant list for participant '<participant_name>'
        When I click on delete button in confirmation modal
        Then I see the participant '<participant_name>' is removed from the room participants list

        # second teacher do not see the room
        Given I am logged in as a '<teacher_2>' at '<namespace>'
        When I go to rooms overview
        Then I do not see '<room_name>' on room overview page

        # post-condition: first teacher deletes the room
        Given I am logged in as a '<teacher_1>' at '<namespace>'
        When I go to rooms overview
        When I click on button Open to go to room '<room_name>' at position '0'
        Then I see the detail page of room '<room_name>'
        When I click on three dot menu in room page
        When I select the three dot menu action 'delete'
        When I confirm the deletion in the room delete dialog
        Then I see the notification that the room is being deleted
        When I close the notification to delete the room at once
        Then I do not see '<room_name>' on room overview page

        @school_api_test
        Examples:
            | teacher_1    | teacher_2    | namespace | room_name            | school_name           | role_name      | participant_name |
            | teacher1_brb | teacher2_brb | brb       | CypressAut Room Name | cypress-test-school-1 | Lernbegleitend | teacher_2        |

        @staging_test
        Examples:
            | teacher_1    | teacher_2    | namespace | room_name            | school_name                 | role_name      | participant_name |
            | teacher1_brb | teacher2_brb | brb       | CypressAut Room Name | Felix Mendelssohn-Gymnasium | Lernbegleitend | Hande            |
