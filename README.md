# Interactive Bézier Rope (Web)

## Overview
This project implements an interactive cubic Bézier curve that behaves like a springy rope.
The curve reacts to real-time mouse input and is rendered at 60 FPS using plain HTML Canvas
and vanilla JavaScript.

All Bézier math, tangent computation, and spring-damping physics are implemented manually,
without using any prebuilt graphics, animation, or physics libraries.

## Bézier Curve Mathematics
The cubic Bézier curve is defined using four control points:

B(t) = (1−t)³P₀ + 3(1−t)²tP₁ + 3(1−t)t²P₂ + t³P₃

- P₀ and P₃ are fixed endpoints.
- P₁ and P₂ are dynamic control points.
- The curve is sampled for t ∈ [0, 1] using small increments (Δt = 0.01) to render a smooth path.

No built-in Bézier APIs (such as Canvas `bezierCurveTo`) are used.

## Tangent Computation
Tangents along the curve are computed using the derivative of the cubic Bézier equation:

B′(t) = 3(1−t)²(P₁−P₀) + 6(1−t)t(P₂−P₁) + 3t²(P₃−P₂)

The tangent vectors are normalized and visualized as short line segments at regular intervals
along the curve, illustrating the local direction of the curve.

## Physics Model
To create smooth, rope-like motion, a spring-damping model is applied to the dynamic control points:

acceleration = −k(position − target) − damping × velocity

- `k` controls the stiffness of the spring.
- `damping` reduces oscillation and stabilizes motion.

This model ensures natural, elastic movement rather than abrupt position changes.

## Interaction
- Mouse movement controls the target position for the dynamic control points.
- Motion is updated continuously using `requestAnimationFrame` to maintain real-time performance.

## Rendering
The visualization includes:
- The cubic Bézier curve
- Visible control points
- Tangent vectors along the curve

Rendering is done using the HTML Canvas 2D context at approximately 60 FPS.

## Rules Compliance
- No prebuilt Bézier, animation, or physics libraries are used
- All math and physics logic is implemented manually
- Code is cleanly organized into math, physics, input, and rendering sections

## How to Run
1. Clone or download this repository.
2. Open `index.html` in any modern web browser.
3. Move the mouse to interact with the Bézier rope.

No additional setup or server is required.

## Demo
A short screen recording (`demo.mp4`) is included to demonstrate real-time interaction
and smooth rope-like behavior.
