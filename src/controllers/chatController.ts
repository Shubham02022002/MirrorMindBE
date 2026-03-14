import { Request, Response } from "express";

interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

export const chatController = async (
  req: MulterRequest,
  res: Response,
): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ success: false, error: "No audio file uploaded" });
      return;
    }

    res.status(200).json({
      success: true,
      text: "Hi I've received your audio.",
      fileInfo: {
        filename: req.file.filename,
        size: req.file.size,
        path: req.file.path,
      },
    });
  } catch (error) {
    console.error("Chat controller error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};
