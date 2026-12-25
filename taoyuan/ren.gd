extends CharacterBody2D

## 行走速度（像素/秒）。16x16 瓦片地图建议 50~65，移速过快会导致明显滑步
@export var walk_speed: float = 55.0
## 按住 Shift 时的奔跑速度（像素/秒）
@export var run_speed: float = 90.0
## 单步步幅（像素）：每迈一步对应的地面距离，用于自动同步动画快慢（调小迈腿更快，调大迈腿更慢）
@export var step_stride: float = 14.0

const WALK_FRAMES_PER_STEP: float = 4.0 # 8 帧行走循环包含左右各一步（每步 4 帧）

@onready var animated_sprite: AnimatedSprite2D = $AnimatedSprite2D


func _ready() -> void:
	# 单独运行 ren.tscn 时使用场景内预览相机；若实例化到主场景中则自动停用，避免覆盖主场景相机
	if owner != null and owner != get_tree().current_scene:
		var preview_cam := owner.get_node_or_null("Camera2D") as Camera2D
		if preview_cam != null:
			preview_cam.enabled = false


func _physics_process(_delta: float) -> void:
	var direction := _get_move_direction()
	var is_running := Input.is_physical_key_pressed(KEY_SHIFT)
	var target_speed := run_speed if is_running else walk_speed

	velocity = direction * target_speed
	move_and_slide()

	var actual_speed := get_real_velocity().length()
	if direction != Vector2.ZERO and actual_speed > 1.0:
		var base_fps := animated_sprite.sprite_frames.get_animation_speed(&"walk")
		var target_fps := (actual_speed / maxf(step_stride, 1.0)) * WALK_FRAMES_PER_STEP
		if is_running:
			# 跑步时步幅自然比走路略大
			target_fps *= 0.85
		animated_sprite.speed_scale = target_fps / maxf(base_fps, 1.0)

		if animated_sprite.animation != &"walk" or not animated_sprite.is_playing():
			animated_sprite.play(&"walk")
	else:
		animated_sprite.speed_scale = 1.0
		if animated_sprite.animation != &"idle":
			animated_sprite.play(&"idle")


func _get_move_direction() -> Vector2:
	var arrow_dir := Input.get_vector(&"ui_left", &"ui_right", &"ui_up", &"ui_down")
	var wasd_dir := Vector2(
		float(Input.is_physical_key_pressed(KEY_D)) - float(Input.is_physical_key_pressed(KEY_A)),
		float(Input.is_physical_key_pressed(KEY_S)) - float(Input.is_physical_key_pressed(KEY_W))
	)
	var combined := arrow_dir + wasd_dir
	return combined.normalized() if combined.length() > 1.0 else combined
