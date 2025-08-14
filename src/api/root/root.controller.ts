//this is just the root routes. the / endpoint , we are adding the / and the health route

// imports
import { Request, Response, Router } from 'express';
import os from 'os';
import mongoose from 'mongoose';

const rootRouter = Router();
//Alex move this to a utils folder if you read this
const formatbytestogb = (bytes: number): string =>
  `${(bytes / 1024 ** 3).toFixed(2)} gb`;

const getsystemstatus = (
  freememorygb: number,
  loadavg: number,
  cpucores: number
): string => {
  if (freememorygb < 1) return 'warning: low memory';
  if (loadavg > cpucores) return 'warning: high cpu load';
  return 'healthy';
};

// mongodb health check
const checkdbhealth = async (): Promise<string> => {
  if (mongoose.connection.readyState !== 1) return 'disconnected';
  try {
    if (!mongoose.connection.db) return 'error';
    await mongoose.connection.db.admin().ping();
    return 'connected';
  } catch {
    return 'error';
  }
};

//normal route
rootRouter.get('/', (_req: Request, res: Response) => {
  console.log(`hello world from the topboard server!`);
  res.status(200).send('🚀 hello world from the topboard server!');
});

// healthcheck route
rootRouter.get('/health', async (_req: Request, res: Response) => {
  const freememorygb = parseFloat(formatbytestogb(os.freemem()));
  const totalmemorygb = parseFloat(formatbytestogb(os.totalmem()));
  const loadavg = os.loadavg()[0];
  const cpucores = os.cpus().length;

  const dbstatus = await Promise.race<string>([
    checkdbhealth(),
    new Promise<string>((resolve) =>
      setTimeout(() => resolve('timeout'), 5000)
    ),
  ]);

  res.status(200).json({
    server: {
      status: getsystemstatus(freememorygb, loadavg, cpucores),
      cpu: {
        model: os.cpus()[0].model,
        cores: cpucores,
        loadaverage: loadavg.toFixed(2),
      },
      memory: {
        free: `${freememorygb} gb`,
        total: `${totalmemorygb} gb`,
        usagepercent: ((1 - freememorygb / totalmemorygb) * 100).toFixed(1),
      },
      system: {
        architecture: os.arch(),
        platform: os.platform(),
        uptime: `${(os.uptime() / 3600).toFixed(2)} hours`,
        hostname: os.hostname(),
      },
    },
    database: { status: dbstatus },
  });
});

export default rootRouter;
