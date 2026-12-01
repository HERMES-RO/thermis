const express = require("express");
const {
  task_create_controller,
  task_update_controller,
  task_getall_controller,
  archive_task,
  get_all_task_type,
  create_task_type,
  update_task_type_controller,
  delete_task,
} = require("./taskboard.controller");
const { authenticateJWT } = require("../middleware/authentication");

const task_routes = express.Router();

/**
 * @swagger
 * /api/task_board/:
 *   get:
 *     summary: Get all tasks
 *     description: Retrieve every task, with its task type joined in as a nested object
 *     tags:
 *       - Task Board
 *     responses:
 *       200:
 *         description: Successfully retrieved tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Query Successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: 3fa85f64-5717-4562-b3fc-2c963f66afa6
 *                       task_name:
 *                         type: string
 *                         example: Fix login redirect
 *                       description:
 *                         type: string
 *                         example: Session is not ready before the dashboard loads
 *                       priority:
 *                         type: string
 *                         example: high
 *                       status:
 *                         type: string
 *                         example: in_progress
 *                       is_archived:
 *                         type: boolean
 *                         example: false
 *                       created_by:
 *                         type: string
 *                         example: 9c1b2d3e-4f50-4a61-8b72-0d3e4f5a6b7c
 *                       assignee_to:
 *                         type: string
 *                         example: 9c1b2d3e-4f50-4a61-8b72-0d3e4f5a6b7c
 *                       updated_by:
 *                         type: string
 *                         example: 9c1b2d3e-4f50-4a61-8b72-0d3e4f5a6b7c
 *                       create_at:
 *                         type: string
 *                         format: date-time
 *                       updated_at:
 *                         type: string
 *                         format: date-time
 *                       task_type:
 *                         type: object
 *                         description: Joined from the task_type table, not the uuid
 *                         properties:
 *                           title:
 *                             type: string
 *                             example: Bug
 *                           color:
 *                             type: string
 *                             example: "#ff0000"
 *       400:
 *         description: Missing Authorization header
 *       403:
 *         description: Invalid or expired token
 *       500:
 *         description: Query Unsuccessfully
 */
task_routes.get("/", authenticateJWT, task_getall_controller);

/**
 * @swagger
 * /api/task_board/create:
 *   post:
 *     summary: Create a task
 *     description: Creates a task owned by the authenticated user
 *     tags:
 *       - Task Board
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - task_name
 *               - priority
 *             properties:
 *               task_name:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 70
 *                 example: Fix login redirect
 *               priority:
 *                 type: string
 *                 example: high
 *               description:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *                 example: Session is not ready before the dashboard loads
 *               assignee_to:
 *                 type: string
 *                 description: User id, or an empty string for unassigned
 *                 example: 9c1b2d3e-4f50-4a61-8b72-0d3e4f5a6b7c
 *               task_type:
 *                 type: string
 *                 description: task_type id, or an empty string for none
 *                 example: 7b9e1f20-8c3d-4e5a-9f61-2a3b4c5d6e7f
 *               status:
 *                 type: string
 *                 example: todo
 *               created_by:
 *                 type: string
 *                 description: Accepted but ignored - the owner is taken from the JWT
 *     responses:
 *       200:
 *         description: Task created Successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Task created Successfully
 *                 data:
 *                   type: object
 *       400:
 *         description: Validation failed, no values sent, or missing Authorization header
 *       403:
 *         description: Invalid or expired token
 *       500:
 *         description: Task Not created Successfully
 */
task_routes.post("/create", authenticateJWT, task_create_controller);

/**
 * @swagger
 * /api/task_board/update/tasks/{taskid}:
 *   patch:
 *     summary: Update a task
 *     description: Replaces the task fields. task_name and priority are required even though the method is PATCH.
 *     tags:
 *       - Task Board
 *     parameters:
 *       - in: path
 *         name: taskid
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the task to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - task_name
 *               - priority
 *             properties:
 *               task_name:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 70
 *                 example: Fix login redirect
 *               priority:
 *                 type: string
 *                 example: medium
 *               description:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *                 example: Reproduced on staging
 *               assignee_to:
 *                 type: string
 *                 description: User id, or an empty string for unassigned
 *                 example: 9c1b2d3e-4f50-4a61-8b72-0d3e4f5a6b7c
 *               task_type:
 *                 type: string
 *                 description: task_type id, or an empty string for none
 *                 example: 7b9e1f20-8c3d-4e5a-9f61-2a3b4c5d6e7f
 *               status:
 *                 type: string
 *                 example: done
 *     responses:
 *       200:
 *         description: Updated Task successfully
 *       400:
 *         description: No data found, validation error, or missing Authorization header
 *       403:
 *         description: Invalid or expired token
 *       500:
 *         description: Internal server error
 */
task_routes.patch(
  "/update/tasks/:taskid",
  authenticateJWT,
  task_update_controller,
);

/**
 * @swagger
 * /api/task_board/archive_task/{task_id}:
 *   put:
 *     summary: Archive or unarchive a task
 *     description: This route is not protected by the JWT middleware.
 *     tags:
 *       - Task Board
 *     security: []
 *     parameters:
 *       - in: path
 *         name: task_id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the task to archive
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - is_archived
 *             properties:
 *               is_archived:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: task Updated
 *       400:
 *         description: No Boolean was passed
 *       500:
 *         description: Could not update Task archive
 */
task_routes.put("/archive_task/:task_id", archive_task);

//task_types below
/**
 * @swagger
 * /api/task_board/task_type:
 *   get:
 *     summary: Get all task types
 *     tags:
 *       - Task Types
 *     responses:
 *       200:
 *         description: Successfully got Task Type
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Successfully got Task Type
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: 7b9e1f20-8c3d-4e5a-9f61-2a3b4c5d6e7f
 *                       title:
 *                         type: string
 *                         example: Bug
 *                       color:
 *                         type: string
 *                         example: "#ff0000"
 *       400:
 *         description: Missing Authorization header
 *       403:
 *         description: Invalid or expired token
 *       500:
 *         description: Could not load tasks _type
 */
task_routes.get("/task_type", authenticateJWT, get_all_task_type);

/**
 * @swagger
 * /api/task_board/create_task_type:
 *   post:
 *     summary: Create a task type
 *     tags:
 *       - Task Types
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 maxLength: 20
 *                 example: Bug
 *               color:
 *                 type: string
 *                 maxLength: 20
 *                 example: "#ff0000"
 *     responses:
 *       200:
 *         description: Added task successfully
 *       400:
 *         description: Invalid input or missing Authorization header
 *       403:
 *         description: Invalid or expired token
 *       500:
 *         description: Something went wrong
 */
task_routes.post("/create_task_type", authenticateJWT, create_task_type);

/**
 * @swagger
 * /api/task_board/update/task_type/{tasktypeid}:
 *   put:
 *     summary: Update a task type
 *     tags:
 *       - Task Types
 *     parameters:
 *       - in: path
 *         name: tasktypeid
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the task type to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 maxLength: 20
 *                 example: Feature
 *               color:
 *                 type: string
 *                 maxLength: 20
 *                 example: "#00aaff"
 *     responses:
 *       200:
 *         description: Updated Task type table successfully
 *       400:
 *         description: Body not found, validation failed, or missing Authorization header
 *       403:
 *         description: Invalid or expired token
 *       500:
 *         description: Internal server Error
 */
task_routes.put(
  "/update/task_type/:tasktypeid",
  authenticateJWT,
  update_task_type_controller,
);
/**
 * @swagger
 * /api/task_board/delete_task/{task_id}:
 *   delete:
 *     summary: Delete a task
 *     tags:
 *       - Task Board
 *     parameters:
 *       - in: path
 *         name: task_id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the task to delete
 *     responses:
 *       200:
 *         description: Task deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: task deleted
 *       400:
 *         description: Missing Authorization header
 *       403:
 *         description: Invalid or expired token
 *       500:
 *         description: Internal server error
 */
task_routes.delete("/delete_task/:task_id", authenticateJWT, delete_task);

module.exports = task_routes;
