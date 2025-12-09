import { Router } from 'express';
import authMiddleware from '../middlewares/auth.middleware.js';
import {
  createApplicationController,
  getApplicationController,
  submitApplicationController,
  previewSubmitController,
  listApplicationsController,
  decisionController,
} from '../controllers/application.controller.js';
import { applicationIdParamValidator, createApplicationValidator } from '../utils/validators.js';
import roleMiddleware from '../middlewares/role.middleware.js';

const router = Router();

router.use(authMiddleware);

router.post('/', createApplicationValidator, createApplicationController);
router.get('/:id', applicationIdParamValidator, getApplicationController);
router.post('/:id/submit', applicationIdParamValidator, submitApplicationController);
router.get('/:id/submit', applicationIdParamValidator, previewSubmitController);
router.get('/', roleMiddleware(['staff', 'admin']), listApplicationsController);
router.put('/:id/decision', roleMiddleware(['staff', 'admin']), decisionController);

export default router;

