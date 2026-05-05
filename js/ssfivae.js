var _____WB$wombat$assign$function_____=function(name){return (self._wb_wombat && self._wb_wombat.local_init && self._wb_wombat.local_init(name))||self[name];};if(!self.__WB_pmw){self.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opens = _____WB$wombat$assign$function_____("opens");
	function onYouTubePlayerReady() {}
		
	$(document).ready(function(){
		
		/* set up event tracking */
		$("#wheretobuy-wrap a").click(function(e){
			label = $(this).attr("name");
			if(label){
				_gaq.push(['_trackEvent', 'Buy', 'Click', label]);
			}
		});

		var default_trailer = $("#thumbs-video li img"); 
		var youtube_key = default_trailer.eq(0).attr("id");
								
		$("#right,#left, div#items a").click(function (e) {
		
			var totalChild = $('#thumbs-screenshot div li img').size();	
			var childWidth = $('#thumbs-screenshot div li img').attr('width');	
			var baseMargin = 0;
			var elemMargin = parseInt($('#items').css('left'));
			
			var marginIncrement = 800;
			
		    switch ($(this).attr('id')){
				case 'right':
		 		$("#items").animate({left:((elemMargin-marginIncrement)+'px')},'slow', function(){
		    		if($(this).css('left')=='-1600px'){
		    			$('#right').removeClass().addClass('hidden');
		    			$('#left').removeClass().addClass('visible');
		  			} else if ($(this).css('left')=='-800px'){$('#left').removeClass().addClass('visible');}
		  		});
		  				
		 		break;
		  		
		  		case 'left':
		  		$("#items").animate({left:((elemMargin+marginIncrement)+'px')},'slow', function(){
		      		if($(this).css('left')=='0px'){
		      			$('#right').removeClass().addClass('visible');
		      			$('#left').removeClass().addClass('hidden');
		      		}
		      	});
				break;
				
				default:			
					$("ul#gameplay-feature-images li").removeClass().addClass("hidden");
					$('ul#gameplay-feature-images li#large-'+$(this).attr('id')).removeClass("hidden").addClass("visible");					
					$("a").removeClass('active');
					$(this).removeClass().addClass('active');
				}
			e.preventDefault();
		});
		
		//video thumb click event
		$("#thumbs-video li a").click(function(e){
			e.preventDefault();
					
			//video_player = document.getElementById("player");
			youtube_key = $(this).children("img").attr("id");
			$("#video-player").attr("src", "http://www.youtube.com/embed/"+ youtube_key + "?wmode=transparent&rel=0&amp;hd=1");
			//video_player.loadVideoById(youtube_key,0);	
			$("#thumbs-video li a").removeClass("active");
			$(this).addClass("active");		
		})
		
		$('#videos,#screenshots').click(function(e) {
			
			$("#video-player").attr("src", "");
			
			e.preventDefault();
			$('#gameplay-menu li').removeClass('active');
			$(this).removeClass('active').addClass('active');	
			switch ($(this).attr('id'))
			{
				case 'videos':
				youtube_key = $("#thumbs-video li a").children("img").attr("id");
				$("#video-player").attr("src", "http://www.youtube.com/embed/"+ youtube_key + "?wmode=transparent&rel=0&amp;hd=1");
		 		$('#video-cont,#screenshots-cont').removeClass().addClass('hidden');
		 		$('#video-cont').removeClass().addClass('visible');
		  		break;
				
				case 'screenshots':
				$("#video-player").attr("src", "");
				$('#video-cont,#screenshots-cont').removeClass().addClass('hidden');
		 		$('#screenshots-cont').removeClass().addClass('visible');
				break;
			}
			
		});

	
	});
}

/*
     FILE ARCHIVED ON 12:24:48 Aug 01, 2014 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 10:06:35 May 05, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  capture_cache.get: 0.432
  load_resource: 15.069
  PetaboxLoader3.datanode: 14.391
*/