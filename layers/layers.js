var wms_layers = [];

var format_DesaIndonesia_0 = new ol.format.GeoJSON();
var features_DesaIndonesia_0 = format_DesaIndonesia_0.readFeatures(json_DesaIndonesia_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_0.addFeatures(features_DesaIndonesia_0);
var lyr_DesaIndonesia_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_0, 
                style: style_DesaIndonesia_0,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_0.png" /> Desa Indonesia'
            });
var format_sungai_1 = new ol.format.GeoJSON();
var features_sungai_1 = format_sungai_1.readFeatures(json_sungai_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sungai_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sungai_1.addFeatures(features_sungai_1);
var lyr_sungai_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sungai_1, 
                style: style_sungai_1,
                popuplayertitle: 'sungai',
                interactive: true,
                title: '<img src="styles/legend/sungai_1.png" /> sungai'
            });
var format_bangunan_2 = new ol.format.GeoJSON();
var features_bangunan_2 = format_bangunan_2.readFeatures(json_bangunan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunan_2.addFeatures(features_bangunan_2);
var lyr_bangunan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunan_2, 
                style: style_bangunan_2,
                popuplayertitle: 'bangunan',
                interactive: true,
                title: '<img src="styles/legend/bangunan_2.png" /> bangunan'
            });
var format_jalan_3 = new ol.format.GeoJSON();
var features_jalan_3 = format_jalan_3.readFeatures(json_jalan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_3.addFeatures(features_jalan_3);
var lyr_jalan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_3, 
                style: style_jalan_3,
                popuplayertitle: 'jalan',
                interactive: true,
                title: '<img src="styles/legend/jalan_3.png" /> jalan'
            });
var format_GANG_4 = new ol.format.GeoJSON();
var features_GANG_4 = format_GANG_4.readFeatures(json_GANG_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GANG_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GANG_4.addFeatures(features_GANG_4);
var lyr_GANG_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GANG_4, 
                style: style_GANG_4,
                popuplayertitle: 'GANG',
                interactive: true,
                title: '<img src="styles/legend/GANG_4.png" /> GANG'
            });
var format_BALIHO_5 = new ol.format.GeoJSON();
var features_BALIHO_5 = format_BALIHO_5.readFeatures(json_BALIHO_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BALIHO_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BALIHO_5.addFeatures(features_BALIHO_5);
var lyr_BALIHO_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BALIHO_5, 
                style: style_BALIHO_5,
                popuplayertitle: 'BALIHO',
                interactive: true,
                title: '<img src="styles/legend/BALIHO_5.png" /> BALIHO'
            });
var format_RUMAH_6 = new ol.format.GeoJSON();
var features_RUMAH_6 = format_RUMAH_6.readFeatures(json_RUMAH_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RUMAH_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RUMAH_6.addFeatures(features_RUMAH_6);
var lyr_RUMAH_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RUMAH_6, 
                style: style_RUMAH_6,
                popuplayertitle: 'RUMAH',
                interactive: true,
                title: '<img src="styles/legend/RUMAH_6.png" /> RUMAH'
            });

lyr_DesaIndonesia_0.setVisible(true);lyr_sungai_1.setVisible(true);lyr_bangunan_2.setVisible(true);lyr_jalan_3.setVisible(true);lyr_GANG_4.setVisible(true);lyr_BALIHO_5.setVisible(true);lyr_RUMAH_6.setVisible(true);
var layersList = [lyr_DesaIndonesia_0,lyr_sungai_1,lyr_bangunan_2,lyr_jalan_3,lyr_GANG_4,lyr_BALIHO_5,lyr_RUMAH_6];
lyr_DesaIndonesia_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_sungai_1.set('fieldAliases', {'id': 'id', 'nama_sunga': 'nama_sunga', });
lyr_bangunan_2.set('fieldAliases', {'id': 'id', 'bgn': 'bgn', 'BGN_1': 'BGN_1', });
lyr_jalan_3.set('fieldAliases', {'id': 'id', 'nama_jln': 'nama_jln', });
lyr_GANG_4.set('fieldAliases', {'id': 'id', 'Gg.gang': 'Gg.gang', });
lyr_BALIHO_5.set('fieldAliases', {'no': 'no', 'EAST€': 'EAST€', 'SOUTH (S)': 'SOUTH (S)', 'NAMA BALIHO': 'NAMA BALIHO', 'KET': 'KET', });
lyr_RUMAH_6.set('fieldAliases', {'id': 'id', 'BANGUNAN': 'BANGUNAN', });
lyr_DesaIndonesia_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_sungai_1.set('fieldImages', {'id': 'TextEdit', 'nama_sunga': 'TextEdit', });
lyr_bangunan_2.set('fieldImages', {'id': 'TextEdit', 'bgn': 'TextEdit', 'BGN_1': 'ExternalResource', });
lyr_jalan_3.set('fieldImages', {'id': 'TextEdit', 'nama_jln': 'TextEdit', });
lyr_GANG_4.set('fieldImages', {'id': 'TextEdit', 'Gg.gang': 'TextEdit', });
lyr_BALIHO_5.set('fieldImages', {'no': 'Range', 'EAST€': 'TextEdit', 'SOUTH (S)': 'TextEdit', 'NAMA BALIHO': 'TextEdit', 'KET': 'TextEdit', });
lyr_RUMAH_6.set('fieldImages', {'id': '', 'BANGUNAN': '', });
lyr_DesaIndonesia_0.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_sungai_1.set('fieldLabels', {'id': 'no label', 'nama_sunga': 'no label', });
lyr_bangunan_2.set('fieldLabels', {'id': 'no label', 'bgn': 'no label', 'BGN_1': 'no label', });
lyr_jalan_3.set('fieldLabels', {'id': 'no label', 'nama_jln': 'no label', });
lyr_GANG_4.set('fieldLabels', {'id': 'no label', 'Gg.gang': 'no label', });
lyr_BALIHO_5.set('fieldLabels', {'no': 'no label', 'EAST€': 'no label', 'SOUTH (S)': 'no label', 'NAMA BALIHO': 'no label', 'KET': 'no label', });
lyr_RUMAH_6.set('fieldLabels', {'id': 'no label', 'BANGUNAN': 'no label', });
lyr_RUMAH_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});