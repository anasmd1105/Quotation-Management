frappe.ui.form.on('Quotation', {
	before_save: function (frm) {
		var grid = frm.fields_dict['items'].grid;
		var selected = grid.get_selected_children();

		if (!selected || selected.length === 0 || selected.length === frm.doc.items.length) {
			return;
		}

		var selected_names = selected.map(function (r) { return r.name; });
		frm.doc.items = frm.doc.items.filter(function (r) {
			return selected_names.indexOf(r.name) !== -1;
		});
		frm.doc.items.forEach(function (r, i) { r.idx = i + 1; });
		frm.refresh_field('items');
	}
});
