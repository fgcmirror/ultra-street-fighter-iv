	$(document).ready(function(){
		
		var $previousStage;
		
		var DestructVideo = function($activeStage){
				$('#'+$previousStage).find('.video-cont iframe').attr('src','');
				$('#'+$activeStage).find('.video-cont iframe').attr('src',$('#'+$activeStage).find('.video-cont iframe').attr('data-def'));		
		}
		
		var primaryTabs = function(){
			
			//Determine the object set to active, and coordinate show-hide
			var $activeStage;
			var revealSpeed = 200;
			var $targetNav = $('ul#tabbed-heading');
			var $dActiveStage = $targetNav.find('li a.active').attr('data-content');

			
			//set default active, can be different
			var SetDefaultStage = function($dActiveStage){
				var $targetTab = $('#tabbed-content');
				$activeStage = $dActiveStage;
				$targetTab.find('#'+$dActiveStage).attr('data-active',true);
				$targetNav.find('li a').each(function(){
					$(this).attr('id', $(this).attr('data-content')+'-nav');
				})
			}
			
			//change target
			var changeTargetTab = function($targetTab){
				
				var showNew = function(){
					$('#'+$targetTab).css('opacity',0).removeClass('hidden').stop().animate({'opacity':1},revealSpeed,function(){
						$(this).attr('data-active', true);
					})
				}
				
				//first remove current
				$('#'+$activeStage).stop().animate({'opacity':0},revealSpeed, function(){
					$(this).addClass('hidden').attr('data-active',false).addClass('hidden');;
					$previousStage = $activeStage;
					$activeStage = $targetTab;
					showNew();
					DestructVideo($activeStage);
				})		
			}
			
			//Change primary active
			var changeActiveTab = function($targetTab){
				$targetNav.find('li a.active').removeClass('active');
				$targetNav.find('li a#'+$targetTab+'-nav').addClass('active');
				$dActiveStage = $targetNav.find('li a#'+$targetTab+'-nav').attr('data-content');
			}
			
			//Bind some clicks
			$targetNav.find('li a').click(function(e){
				var $targetTab = $(this).attr('data-content');
				if($targetTab != $dActiveStage){
					changeTargetTab($targetTab);
					changeActiveTab($targetTab);
				}
				e.preventDefault();
			})
			
			SetDefaultStage($dActiveStage);
			
		}//primary tab
		
		
		var videoSelector = function(){
			//Defaults
			var $activeVideo = $('#vita-video-container').attr('data-video');
			var $targetLink = $('.video-playlist-selector li a');
			var $targetPlayer; 
			var animationSpeed = 100;
			
			//Setup some ID's for download
			$targetLink.parent().each(function(){
				var theid = $(this).find('a').attr('href').split('#')[1];
				$(this).attr('id', theid);
			})		
			
			//Handle the Video Refresh
			$targetLink.click(function(e){
				
				//Reset for local change
				$targetLink = $(this);
				
				//Defaults				
				var videoCode = $(this).attr('data-videoid');
				var activeSection = $(this).parent().find('a.active').parent().attr('id');
				clickedVideoCat = $(this).attr('href').split('#')[1];
				targetPlayer = $(this).attr('href').split('#')[2];
				
				//if the values don't match run it
				if(clickedVideoCat != $activeVideo){
					//Animate the player
					$('#'+targetPlayer+'-video-container').stop().animate({'opacity':0},animationSpeed,function(){			
						$(this).addClass('hidden').find('iframe').attr('src', videoCode);
						$('#'+targetPlayer+'-video-container iframe').attr('data-def',videoCode);
						revealPlayer();
					})
					
					//Show the player, called at end of bubble 
					var revealPlayer = function(){
						$('#'+targetPlayer+'-video-container').css('opacity',0).removeClass('hidden').delay(300).animate({'opacity':1},animationSpeed);
						$activeVideo = clickedVideoCat;
					}
					
					var setActiveTab = function(clickedVideoCat){
						//.addClass('active');
						$targetLink.parent().parent().find('li a').each(function(){
							$(this).removeClass('active');
						})
						$targetLink.parent().parent().find('#'+clickedVideoCat+' a').addClass('active');
					}
					
					//Set the Active Tab
					setActiveTab(clickedVideoCat);	
				}
				
				e.preventDefault();	
			});		
		}//videoselector
		
		
		//run it man
		primaryTabs();
		videoSelector();
		
	})