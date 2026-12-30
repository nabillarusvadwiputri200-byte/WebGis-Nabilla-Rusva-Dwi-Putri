var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_tutupanlahan_1 = new ol.format.GeoJSON();
var features_tutupanlahan_1 = format_tutupanlahan_1.readFeatures(json_tutupanlahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tutupanlahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tutupanlahan_1.addFeatures(features_tutupanlahan_1);
var lyr_tutupanlahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tutupanlahan_1, 
                style: style_tutupanlahan_1,
                popuplayertitle: 'tutupan lahan',
                interactive: true,
    title: 'tutupan lahan<br />\
    <img src="styles/legend/tutupanlahan_1_0.png" /> Empang<br />\
    <img src="styles/legend/tutupanlahan_1_1.png" /> Hutan<br />\
    <img src="styles/legend/tutupanlahan_1_2.png" /> Kebun<br />\
    <img src="styles/legend/tutupanlahan_1_3.png" /> Padang Rumput<br />\
    <img src="styles/legend/tutupanlahan_1_4.png" /> Pasir<br />\
    <img src="styles/legend/tutupanlahan_1_5.png" /> Permukiman<br />\
    <img src="styles/legend/tutupanlahan_1_6.png" /> Sawah<br />\
    <img src="styles/legend/tutupanlahan_1_7.png" /> Sungai<br />\
    <img src="styles/legend/tutupanlahan_1_8.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_tutupanlahan_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_tutupanlahan_1];
lyr_tutupanlahan_1.set('fieldAliases', {'id': 'id', 'Tutupan la': 'Tutupan la', 'Nilai CP': 'Nilai CP', });
lyr_tutupanlahan_1.set('fieldImages', {'id': 'TextEdit', 'Tutupan la': 'TextEdit', 'Nilai CP': 'TextEdit', });
lyr_tutupanlahan_1.set('fieldLabels', {'id': 'no label', 'Tutupan la': 'inline label - always visible', 'Nilai CP': 'inline label - always visible', });
lyr_tutupanlahan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});