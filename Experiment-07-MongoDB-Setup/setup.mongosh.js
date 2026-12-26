use('studentDB');

const existing = db.getCollectionNames();
if (!existing.includes('students')) {
  db.createCollection('students');
  print('Created collection: students');
} else {
  print('Collection already exists: students');
}

print('Databases:');
printjson(db.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));

print('Collections in studentDB:');
printjson(db.getCollectionNames());
