import multer from "multer";

const uploadExel = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB file
  },
  fileFilter: (req, file, cb) => {
    const isExcel =
      file.mimetype ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
      file.mimetype === "application/vnd.ms-excel" ||
      file.mimetype === "application/vnd.ms-excel.sheet.macroEnabled.12";

    console.log("isExcel", isExcel);
    if (!isExcel) {
      return cb(new Error("Only Excel files are allowed"));
    }
    cb(null, true); // go ahead
  },
});

export default uploadExel;
