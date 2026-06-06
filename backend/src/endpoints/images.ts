import express from "express";
import { prisma } from "../database.ts";
import { OAuth2Client } from 'google-auth-library';
import path from "node:path";
import fs from "fs";

const router = express.Router();
const client = new OAuth2Client();


async function getUserId(token: string): Promise<string> {
  try {
    const ticket = await client.verifyIdToken({
        idToken: token,
        audience: '263931972861-d9h16l9d31510vc89mpcghsb30mejq5s.apps.googleusercontent.com'
    });
    const payload = ticket.getPayload();
    // This ID is unique to each Google Account, making it suitable for use as a primary key
    // during account lookup. Email is not a good choice because it can be changed by the user.
    
    return payload['sub'];
  } 
  catch(e) {
    return null;
  }
}

router.post("/upload/:listingId", async (req, res) => {
  if (!req.files) {
    return res.status(400).send("No files uploaded.");
  }

  let mainImage: boolean = JSON.parse(req.body.main.toLowerCase());
  let sortOrder: number = Number(req.body.sortOrder);
  let listingId: number = Number(req.params.listingId);

  let files = req.files.files;

  // Ensure it's always an array
  if (!Array.isArray(files)) {
    files = [files];
  }

  let googleId = await getUserId(req.headers.authorization);

  if (googleId == null){
    res.send("No");
    return;
  }
   
  let user = await prisma.user.findUnique({
        where: {
            googleId: googleId
        }
  });

  let listing = await prisma.listing.findUnique({
        where: {
            id: listingId
        }
  });

  if (listing.authorId !== user.id) {
        res.send("No");
        return;
  }

  const allowedTypes = ['image/png', 'image/jpeg'];

  for (let i = 0; i < files.length; i++) {
    if (!allowedTypes.includes(files[i].mimetype))
        continue;

    await prisma.listingImage.create({
        data: {
            listingId: listingId,
            mimeType: files[i].mimetype,
            fileName: files[i].name,
            content: new Uint8Array(files[i].data),
            main: mainImage,
            sortOrder: sortOrder
        }
    })
  }

  res.send("Files uploaded");
});

// router.post("/upload/:listingId", async (req, res) => {
//   if (!req.files) {
//     return res.status(400).send("No files uploaded.");
//   }

//   let mainImageIndex = parseInt(req.body.main);

//   let files = req.files.files;

//   // Ensure it's always an array
//   if (!Array.isArray(files)) {
//     files = [files];
//   }

//   let googleId = await getUserId(req.headers.authorization);

//   if (googleId == null){
//     res.send("No");
//     return;
//   }

//   let listingId: number = Number(req.params.listingId);
    
//   let user = await prisma.user.findUnique({
//         where: {
//             googleId: googleId
//         }
//   });

//   let listing = await prisma.listing.findUnique({
//         where: {
//             id: listingId
//         }
//   });

//   if (listing.authorId !== user.id) {
//         res.send("No");
//         return;
//   }

//   const allowedTypes = ['image/png', 'image/jpeg', 'application/pdf'];

//   for (let i = 0; i < files.length; i++) {
//     if (!allowedTypes.includes(files[i].mimetype))
//         continue;

//     await prisma.listingImage.create({
//         data: {
//             listingId: listingId,
//             mimeType: files[i].mimetype,
//             fileName: files[i].name,
//             content: new Uint8Array(files[i].data),
//             main: mainImageIndex === i ? true : false
//         }
//     })
//   }

//   res.send("Files uploaded");
// });

router.get("/get/:imageId", async (req, res) => {
    const file = await prisma.listingImage.findUnique({
        where: { id: Number(req.params.imageId) }
    });

    if (!file) {
        return res.status(404).send("Not found");
    }

    res.setHeader("Content-Type", file.mimeType);
    res.send(file.content);
});


router.post("/category/:categoryId", async (req, res) => {
  if (!req.files) {
    return res.status(400).send("No files uploaded.");
  }

  let files = req.files.files;

  // Ensure it's always an array
  if (!Array.isArray(files)) {
    files = [files];
  }

  let category = Number(req.params.categoryId);

  for (const file of files) {
    await prisma.category.update({
        where: {
            id: category
        },
        data: {
            imageBytes: new Uint8Array(file.data),
            imageMimeType: file.mimetype
        }
    })
  }

  res.send("Files uploaded");
});



router.get("/category/:categoryId", async (req, res) => {
    const file = await prisma.category.findUnique({
        where: { id: Number(req.params.categoryId) }
    });

    if (!file) {
        return res.status(404).send("Not found");
    }

    res.setHeader("Content-Type", file.imageMimeType);
    res.send(file.imageBytes);
});


router.get("/listing/main/:listingId", async (req, res) => {
    let file = await prisma.listingImage.findFirst({
      where: { listingId: Number(req.params.listingId), main: true }
    });

    if (!file) {
      file = await prisma.listingImage.findFirst({
        where: { listingId: Number(req.params.listingId) }
      });
    }

    if (!file) {
      const fallbackPath = path.join(__dirname, "../../assets/placeholder.jpg");
      const fileBuffer = fs.readFileSync(fallbackPath);
      res.setHeader("Content-Type", "image/png");
      return res.end(fileBuffer);
    }

    res.setHeader("Content-Type", file.mimeType);
    res.send(file.content);
});

router.get("/placeholder", async (req, res) => {
    const fallbackPath = path.join(__dirname, "../../assets/placeholder.jpg");
    const fileBuffer = fs.readFileSync(fallbackPath);
    res.setHeader("Content-Type", "image/png");
    return res.end(fileBuffer);
});


export default router;