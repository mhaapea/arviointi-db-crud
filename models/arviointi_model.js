const db = require('../database');

const arviointi = {
  getAll: function(callback) {
    return db.query('select * from arviointi', callback);
  },
  getOne: function(id, callback) {
    return db.query('select * from arviointi where idArviointi=?', [id], callback);
  },
  add: function(arviointi, callback) {
    return db.query(
      'insert into arviointi (idOpintojakso,idOpiskelija,Arvosana) values(?,?,?)',
      [arviointi.idOpintojakso, arviointi.idOpiskelija, arviointi.Arvosana], // idArviointi & pvm ei tarvitse inserttaa mitään
      callback
    );
  },
  delete: function(id, callback) {
    return db.query('delete from arviointi where idArviointi=?', [id], callback);
  },
  update: function(id, arviointi, callback) {
    return db.query(
      'update arviointi set idOpintojakso=?, idOpiskelija=?, Arvosana=? where idArviointi=?',
      [arviointi.idOpintojakso, arviointi.idOpiskelija, arviointi.idArviointi, id], // --||--
      callback
    );
  }
};
module.exports = arviointi;