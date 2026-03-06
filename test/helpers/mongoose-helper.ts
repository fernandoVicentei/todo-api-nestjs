import { MongoMemoryServer } from 'mongodb-memory-server';
import * as mongoose from 'mongoose';
import Fixtures from 'node-mongodb-fixtures';

export class MongooseHelper {
  static createServer = async (): Promise<MongoMemoryServer> =>
    MongoMemoryServer.create();

  static setup = async (mongoServer: MongoMemoryServer): Promise<string> => {
    const uri = mongoServer.getUri();

    const fixtures = new Fixtures({
      dir: `${__dirname}/../fixtures/`,
      filter: 'tasks\\.js$',
      mute: true,
    });

    try {
      await fixtures.connect(uri);
      await fixtures.unload();
      await fixtures.load();
    } finally {
      await fixtures.disconnect();
    }

    await mongoose.connect(uri, { autoIndex: true });
    return uri;
  };

  static clearDatabase = async (): Promise<void> => {
    const collections = mongoose.connection.collections;
    for (const key of Object.keys(collections)) {
      await collections[key].deleteMany({});
    }
  };

  static disconnect = async (mongoServer: MongoMemoryServer) => {
    await mongoose.disconnect();
    await mongoServer.stop();
  };
}
