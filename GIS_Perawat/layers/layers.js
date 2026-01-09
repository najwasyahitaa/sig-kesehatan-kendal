var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM',
    'type': 'base',
    source: new ol.source.OSM()
})
]
});
var format_Perawat_0 = new ol.format.GeoJSON();
var features_Perawat_0 = format_Perawat_0.readFeatures(json_Perawat_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Perawat_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Perawat_0.addFeatures(features_Perawat_0);var lyr_Perawat_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Perawat_0, 
                style: style_Perawat_0,
    title: 'Perawat<br />\
    <img src="styles/legend/Perawat_0_0.png" /> Sedikit<br />\
    <img src="styles/legend/Perawat_0_1.png" /> Banyak<br />'
        });

lyr_Perawat_0.setVisible(true);
var layersList = [baseLayer,lyr_Perawat_0];
lyr_Perawat_0.set('fieldAliases', {'WADMKC': 'Kecamatan', 'Perawat': 'Perawat', });
lyr_Perawat_0.set('fieldImages', {'WADMKC': 'TextEdit', 'Perawat': 'TextEdit', });
lyr_Perawat_0.set('fieldLabels', {'WADMKC': 'inline label', 'Perawat': 'inline label', });
lyr_Perawat_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});