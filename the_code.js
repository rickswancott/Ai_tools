	
	
	// ***************game with projectile motion********************
	 // uses y= 1/2 a*t squared to plot vertical motion of y coordinates
	 // x coordinates x= v*t  to plot x coords for horizontal motion

	//***********ctx = context*******************
	var target_layer, target_ctx, projectile_layer, projectile_ctx, background_layer, background_ctx, rubberband_layer, rubberband_ctx, text_box_layer, text_box_ctx ;
	var point, style, drag = null, dPoint,slope;
	// ************ image resources  *************
	var background = new Image();
	background.src ="background.png";
    var target = new Image();
	target.src ='saucer.png';
	var projectile = new Image();
	projectile.src ="astronaut.png";
//*************   sound resources
	var splash_snd = new Audio("scream.wav");
	var stretch_snd = new Audio("stretch.wav");
	var collision_snd= new Audio("hit.wav");
	// ****************  globals  *********************
	var target_length= 50;
	var score=0;
	var collision=true;
	var the_angle = 45;
	var projectileFlying = false; // flag to control animation loop
	var targetObj = {x: 0, y: 0, halfWidth: 50, halfHeight: 50}; // dynamic target bounds
	//***********  timer ********
	var seconds=0 // seconds
	var stretch_factor = 0
	var gravity = 9.8
	
	//********************* layers*************************
	background_layer= document.getElementById("background_layer");
	background_ctx = background_layer.getContext("2d");
	
	projectile_layer = document.getElementById("projectile_layer");
	projectile_ctx = projectile_layer.getContext('2d');	
	
	rubberband_layer = document.getElementById("rubberband_layer");
	rubberband_ctx = rubberband_layer.getContext("2d");
			
	text_box_layer = document.getElementById("text_box_layer");
	text_box_ctx = text_box_layer.getContext("2d");
						
	target_layer = document.getElementById("target_layer");
	target_ctx = target_layer.getContext("2d");
	
	
// ************  timer functions *************
function startTime()
{
var today=new Date();
s=today.getSeconds();
minutes=today.getMinutes();
// add a zero in front of numbers<10
seconds=checkTime(s);
t=setTimeout(function(){startTime()},500);
}

function checkTime(i)
{
if (i<10)
  {
  i="0" + i;
  }
return i;
}
// ********  end of timer functions ******************

	//---------function draw background------------------
	function Draw_background() {
	background_ctx.clearRect(0, 0, 1000, 800);
	background_ctx.drawImage(background, 0, 0);
	}
	
// ****************** draw_text function for score *************************
        function DrawText() {
            startTime()
        	text_box_ctx.save();	
			text_box_ctx.clearRect(0, 0, 1000, 800);
            text_box_ctx.fillStyle = "black";
            text_box_ctx.font = "10pt Helvetica";
            text_box_ctx.textAlign = "center";
            text_box_ctx.textBaseline = "middle";
            text_box_ctx.fillText("Your score is " + score +"  " + "Saucer coords  " + target_x_loc +"  " + target_y_loc +"  " + "time  " + minutes+": "+ seconds , 200 , text_box_layer.height / 2);
			text_box_ctx.restore();
			// ************draw another saucer********
			
        }
//***************************************************************************************

function Draw_Target()
   { 
   // choose a random location for the target x and y coordinates
   	target_x_loc =Math.floor((Math.random()*400)+1) +300;
	target_y_loc =Math.floor((Math.random()*400)+1) + 100;
	target_ctx.save();
	target_ctx.clearRect(0, 0, 1000, 800);
	target_ctx.drawImage(target, target_x_loc, target_y_loc);
	target_ctx.restore();
	// Set dynamic target bounds
	targetObj.x = target_x_loc;
	targetObj.y = target_y_loc;
   }
// ******************  end draw_target function

	// test code 
	
// *********************** function check for a collision**********************
// *********************** between projectile and target **********************

	function collisioncheck(){
				
				if (((pro.x > targetObj.x - targetObj.halfWidth) && (pro.x < targetObj.x + targetObj.halfWidth)) && ((pro.y > targetObj.y - targetObj.halfHeight) && (pro.y < targetObj.y + targetObj.halfHeight))){ 
				score += 10;  // ************ increment the score ****************
				projectileFlying = false; // stop animation on hit
				DrawText();
				Draw_Target();
				collision_snd.play() }
				else { }	// do nothing			
				}

	//_____________animate the projectile___________________
	
	function Slingshot_projectile()
	{ 
	projectile_ctx.clearRect(0, 0, projectile_layer.width, projectile_layer.height);
	rubberband_ctx.clearRect(0, 0, rubberband_layer.width, rubberband_layer.height); // remove starting projectile image

	frameCount = 0;
	projectileFlying = true; // start animation
	//********************************Create a Projectile object with an Array of properties************
	pro = {x:100,y:270,r:5,v:stretch_factor,theta: the_angle};
	
	// **************************Math.PI/180=Pi divided by 180********************************
	//v= stretch_factor
	v0x = pro.v * Math.cos(pro.theta * Math.PI/180 );
	v0y = pro.v * Math.sin(pro.theta * Math.PI/180 );
	startX = pro.x;
	startY = pro.y;
	g = gravity;
	//g=gravity set in the header.
	
	//*********************************************************
	// *********************start the loop**********************
	var intervalId = setInterval(function()
	{ 
	if (!projectileFlying) {
		clearInterval(intervalId);
		projectile_ctx.clearRect(0, 0, projectile_layer.width, projectile_layer.height); // clear projectile on stop
		rubberband_ctx.drawImage(projectile, point.p1.x-20, point.p1.y-60); // redraw drag image
		return;
	}
	rubberband_ctx.clearRect(0, 0, rubberband_layer.width, rubberband_layer.height); // remove starting projectile image

	projectile_ctx.clearRect(0, 0, projectile_layer.width, projectile_layer.height);

	//smooth clear
	projectile_ctx.save();
	projectile_ctx.drawImage(background,0,0);
	projectile_ctx.restore();
	// ----------------is the projectile still in the screen area??------------
	if(pro.y<projectile_layer.height - pro.r && pro.x < projectile_layer.width - pro.r)
		{
		pro.x = startX + v0x * frameCount;
		pro.y = startY - ( v0y * frameCount - (1/2 * g * Math.pow(frameCount,2)) );
		projectile_ctx.save();
		projectile_ctx.drawImage(projectile,pro.x,pro.y);  // draw the projectile
		//projectile_ctx.drawImage(projectile,pro.x + 30,pro.y);  // draw the projectile
		projectile_ctx.restore();
		frameCount+=.035;
		//  **************call function to check for a collision******************
		collisioncheck();
		} else {
			projectileFlying = false; // stop when off-screen
			clearInterval(intervalId);
			projectile_ctx.clearRect(0, 0, projectile_layer.width, projectile_layer.height); // clear projectile from screen
			rubberband_ctx.drawImage(projectile, point.p1.x-20, point.p1.y-60); // redraw drag image
		}
	}, 1000/75); 
	
	
	// ********   end of loop *********** 
	rubberband_ctx.drawImage(projectile,170,210); // restore projectile to starting position

	}// ______________  end of slingshot projectile function__________________

		// ************define initial points *************
		function Init() {
			Draw_background();
			Draw_Target();
			point = {p1: { x:200, y:220 }}; // control point on rubberband line
			point.cp1 = { x: 280, y: 200 }; // origin of rubberband line
				
			// default styles
			style = {
				cpline:	{ width: 4, color: "#000" },
				point: { radius: 50}
			}
			
			// line style defaults for the rubberband
			rubberband_ctx.lineCap = "round";
			rubberband_ctx.lineJoin = "round";

			// event handlers
			//onmousedown=when the user holds down the mouse button.
			rubberband_layer.onmousedown = DragStart;
			//onmousemove= when the user moves the cursor.
			rubberband_layer.onmousemove = Dragging;
			//onmouseup = when the user releases a mouse button
			rubberband_layer.onmouseup =  DragEnd;
			rubberband_layer.onmouseout = DragEnd;
			//onmouseout = each time the mouse pointer leaves the area
			rubberband_ctx.drawImage(projectile,point.p1.x-20,point.p1.y-30);

			Draw_background();
			Draw_rubberband();
			DrawText();
			Draw_Target()
			
		}
		
		
		// draw rubber band
		function Draw_rubberband() 
		{
			Draw_background();

			rubberband_ctx.clearRect(0, 0, rubberband_layer.width, rubberband_layer.height);
			
			// control lines
			rubberband_ctx.lineWidth = style.cpline.width;
			rubberband_ctx.strokeStyle = style.cpline.color;
			rubberband_ctx.beginPath();
			rubberband_ctx.moveTo(point.p1.x, point.p1.y);
			rubberband_ctx.lineTo(point.cp1.x, point.cp1.y);
			rubberband_ctx.stroke();
			
			rubberband_ctx.drawImage(projectile,point.p1.x-20,point.p1.y-60);

		}
		

		// start dragging
		function DragStart(e) 
		{
			e = MousePos(e);
			var dx, dy;
			for (var p in point) 
			{
				dx = point.p1.x - e.x;
				dy = point.p1.y - e.y;
				if ((dx * dx) + (dy * dy) < style.point.radius * style.point.radius) 
				{
					drag = p;
					dPoint = e;
					projectile_layer.style.cursor = "move";
					return;
				} 
			}
		}
		
		
		// dragging
		function Dragging(e) 
		{
			//Draw_rubberband();

			if (drag) 
			{
				e = MousePos(e);
				if (e.y < 200){e.y=200};
				if (e.y >450){e.y=450};
				if (e.x >280){e.x=280};

				point[drag].x += e.x - dPoint.x;
				point[drag].y += e.y - dPoint.y;
				dPoint = e;
				//______________  sound effects____________
				stretch_snd.play();
				
			Draw_rubberband();

			}
		}
		
		
		// end dragging
		function DragEnd(e) {
			if (drag) {
				e = MousePos(e);

			drag = null;
			rubberband_layer.style.cursor = "default";
			//____________ reset the rubberband_____________
			
			projectile_ctx.clearRect(0, 0, projectile_layer.width, projectile_layer.height);
			
			// calculate velocity and angle theta
			// get coordinates of the corners of triangle formed when the rubber band is stretched
			//   θ = Math.atan(y / x)  where θ is in radians and has to be converted to degrees by  
			//   dividing by Math.PI/180  
			x1loc=280; 
			y1loc=200; 
			x2loc= point.p1.x; 
			y2loc= point.p1.y;
			opposite= x2loc-x1loc;
			adjacent= y2loc-y1loc;
			slope= opposite/adjacent;
			the_angle_radians =  Math.atan(slope);
			the_angle= 90- Math.abs(Math.round(the_angle_radians *(180/Math.PI)));
			if (the_angle > 90 || the_angle < 1 ) {the_angle =45}
			//___________  use the Pythagorean theorum ____________________
			rubberband_length = Math.sqrt((opposite*opposite) + (adjacent*adjacent))
			stretch_factor = Math.round(rubberband_length* 0.2)
			
				
// reset the drag point
			point.p1.x=150
			point.p1.y=270 
			//-------
			
			projectile_ctx.clearRect(0, 0, projectile_layer.width, projectile_layer.height);
			Slingshot_projectile();
			Draw_rubberband();
			
	}
	}
		
		// event parser
		function MousePos(event) {
			event = (event ? event : window.event);
			return {
				x: event.pageX - rubberband_layer.offsetLeft,
				y: event.pageY - rubberband_layer.offsetTop
			}
		}
		


