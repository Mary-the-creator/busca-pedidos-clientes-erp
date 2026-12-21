function sanitize(value) { return String(value).replace(/'/g, "''"); }

var loc = new GlideRecord('cmn_location');
if (loc.get(settings.filial))
  query += " AND PEDIDO.FILIAL = '" + sanitize(loc.getValue('u_codigo_filial')) + "' ";
if (search)
  query += " AND CLIENTE.NOME LIKE '%" + sanitize(search.toUpperCase()) + "%' ";
