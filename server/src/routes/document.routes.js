import { Router } from 'express';
import authMiddleware from '../middlewares/auth.middleware.js';
import roleMiddleware from '../middlewares/role.middleware.js';
import upload from '../middlewares/upload.middleware.js';
import {
  staffValidateController,
  uploadCloudinaryMetaController,
  uploadLocalController,
  uploadParamsController,
} from '../controllers/document.controller.js';
import { storageMode } from '../config/index.js';

const router = Router();

router.use(authMiddleware);
router.post('/documents/upload-params', uploadParamsController);

if (storageMode === 'local') {
  router.post('/applications/:id/documents/:requirementKey', upload.single('file'), uploadLocalController);
} else {
  router.post('/applications/:id/documents/:requirementKey', uploadCloudinaryMetaController);
}

router.put('/documents/:id/validate', roleMiddleware(['staff', 'admin']), staffValidateController);

export default router;

