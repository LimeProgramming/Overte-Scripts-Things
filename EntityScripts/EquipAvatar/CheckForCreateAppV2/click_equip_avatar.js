(class {
	// How close the player needs to be to the entity
	MAX_DISTANCE = 12.5;
	
	// Track timestamp of clicks to weed out double clicking the script and messing it up
	LAST_CLICK_TIME = 0;
	
	// Time to quickly filter out double clicking
	DOUBLECLICK_TIMEOUT = 50;
	
	
	// ========== ON BUTTON PRESS ==========
    mousePressOnEntity(selfID, event) {
        if (event.isPrimaryButton) {
			
			// ========== CREATE APP CHECK ==========
			if (Settings.getValue("io.highfidelity.isEditing")) {
				return;
			}


			// ========== DOUBLE CLICK CHECK ==========
			const now = Date.now();
			
			if ((now - this.LAST_CLICK_TIME) < ( this.DOUBLECLICK_TIMEOUT )) {
                return;
            }
			
			// Update last click time
			this.LAST_CLICK_TIME = now;
			

			// ========== API CALLS: ==========
			// Get the userData + position of the entity 
			const properties = Entities.getEntityProperties(selfID, ["position", "userData"]);
			

			// IF entity does not have userData
			if ( !Object.hasOwn(properties, "userData") || properties.userData.length === 0) { 
				console.log("Entity has no userData. Ignoring click.");
				return;
			}


			// ========== DISTANCE CHECK ==========
			// Get the distance between entity position & user's current position 
			const distance = Vec3.distance(properties.position, MyAvatar.position);
			
			// Perform distance check
			if (distance > this.MAX_DISTANCE) {
				return; 
			}


			// ========== Capture Context ==========
			const self = this;
			
		
			// ========== Capture modifier keys ==========
			const modifiersBitmask = event.keyboardModifiers || 0;
            const modifiers = {
                isControl: (modifiersBitmask & 0x04000000) !== 0,
                isShifted: (modifiersBitmask & 0x02000000) !== 0
            };
			

			// Ignore if player is holding CTRL or SHIFT 
			if (modifiers.isControl || modifiers.isShifted) {
				return;
			}

			// ====================================================================
			// ========== THAT SHOULD BE MOST OF THE QUICK SANITY CHECKS ==========
			// ====================================================================





			// ===== Process Avatar Swap =====
			self.processAvatarSwap(selfID, properties);
		}
	}
				
				
	// ========== MAIN WORKER FUNCTION ==========		
	processAvatarSwap(selfID, properties) {
		
		


		// ===== MAIN MEAT OF THE SCRIPT =====

		try {
			// Parse the JSON string into a usable object
			const data = JSON.parse(properties.userData);
			const url = data.avatarUrl;

			// If there is a URL field, ask for confirmation
			if (url) {
				const confirmed = Window.confirm("Would you like to change into this avatar?");
				
				if (confirmed) {
					//MyAvatar.skeletonModelURL = url;
					MyAvatar.useFullAvatarURL(url);
				}
			}
		} catch (e) {
			console.log("Error parsing userData JSON: " + e);
		}
	
	}

});