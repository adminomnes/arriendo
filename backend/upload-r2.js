const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const fs = require('fs');
const path = require('path');

const ACCOUNT_ID = '0bf545c4840ed203e243f232718a0597';
const BUCKET = 'arriendos-fotos';

async function upload() {
  const client = new S3Client({
    region: 'auto',
    endpoint: `https://${ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY,
      secretAccessKey: process.env.R2_SECRET_KEY,
    },
  });

  const uploadsDir = __dirname;
  const files = fs.readdirSync(uploadsDir).filter(f => f.startsWith('foto_') && f.endsWith('.webp'));

  for (const file of files) {
    const filePath = path.join(uploadsDir, file);
    const fileContent = fs.readFileSync(filePath);
    await client.send(new PutObjectCommand({
      Bucket: BUCKET,
      Key: file,
      Body: fileContent,
      ContentType: 'image/webp',
    }));
    console.log(`✅ Subido: ${file}`);
  }
  console.log('Todas las imágenes subidas a R2');
}

upload().catch(e => console.error('Error:', e.message));
