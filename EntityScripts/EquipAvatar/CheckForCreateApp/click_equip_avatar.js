(class {
	// How close the player needs to be to the entity
	MAX_DISTANCE = 12.5;
	
	// Track timestamp of clicks to weed out double clicking the script and messing it up
	LAST_CLICK_TIME = 0;
	
	// Timeout to allow the editHandleHighlightList to update
	DELAY = 150;
	
	
	// ========== ON BUTTON PRESS ==========
    mousePressOnEntity(selfID, event) {
        if (event.isPrimaryButton) {
			
			// Quick click filter
			const now = Date.now();
			
			if ((now - this.LAST_CLICK_TIME) < (this.DELAY + 10 )) {
                return;
            }
			
			// Update last click time
			this.LAST_CLICK_TIME = now;
			
			
			// Capture 'this' context
			const self = this;
			
		
			// Capture modifier keys
			const modifiersBitmask = event.keyboardModifiers || 0;
            const modifiers = {
                isControl: (modifiersBitmask & 0x04000000) !== 0,
                isShifted: (modifiersBitmask & 0x02000000) !== 0
            };
			
			// ===== LOAD-BEARING DELAY =====
			Script.setTimeout(function() {
				self.processAvatarSwap(selfID, modifiers);
			}, this.DELAY);
		}
	}
				
				
	// ========== MAIN WORKER FUNCTION ==========		
	processAvatarSwap(selfID, modifiers) {
		
		// ===== API CALLS =====
		// Fetch the list of currently selected objects
		const selectionData = Selection.getSelectedItemsList("editHandleHighlightList");
		
		// Get the userData + position of the entity
		const properties = Entities.getEntityProperties(selfID, ["position", "userData"]);
		
		
		// ===== IGNORE CLICK IF SELECTED IN CREATE APP || PLAYER HOLDING MODIFIER KEY =====
		// Check the list of selected objects to see if our entity is in it.
		if (selectionData && selectionData.entities && selectionData.entities.indexOf(selfID) !== -1) {
			console.log("Entity is active in the Create App. Ignoring click.");
			return;
		}
		
		// Ignore if player is holding CTRL, SHIFT or ALT
		if (modifiers.isControl || modifiers.isShifted) {
			return;
		}

	
		// ===== MAIN MEAT OF THE SCRIPT =====
		// If there is no user data, there is no point in continuing
		if (properties.userData) {

			// Get the entities current position
			const entityPosition = properties.position;
			
			// Get the user's current position
			const avatarPosition = MyAvatar.position;
			
			// Get the distance between the two
			const distance = Vec3.distance(entityPosition, avatarPosition);
			
			// Perform distance check
			if (distance > this.MAX_DISTANCE) {
				return; 
			}
		
			try {
				// Parse the JSON string into a usable object
				const data = JSON.parse(properties.userData);
				const url = data.avatarUrl;

				// If there is a URL field, ask for confirmation
				if (url) {
					const confirmed = Window.confirm("Would you like to change into this avatar?");
					
					if (confirmed) {
						MyAvatar.skeletonModelURL = url;
						MyAvatar.useFullAvatarURL(this.targetAvatarUrl);
					}
				}
			} catch (e) {
				console.log("Error parsing userData JSON: " + e);
			}
			
		}
				
	}

});