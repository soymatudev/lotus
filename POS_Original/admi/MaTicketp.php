<?php

namespace Admi;

/**
 * MaTicketp
 *
 * @Table(name="ma_ticketp")
 * @Entity
 */
class MaTicketp
{
    public function getASClassName()
    {
        return 'Admi.MaTicketp';
    }

    /**
     * @var string $id
     *
     * @Column(name="id", type="string", length=20, nullable=false)
     * @Id
     */
    public $id;

    /**
     * @var string $folio
     *
     * @Column(name="folio", type="string", length=20, nullable=true)
     */
    public $folio;

    /**
     * @var string $cveVnd
     *
     * @Column(name="cve_vnd", type="string", length=4, nullable=true)
     */
    public $cveVnd;

    /**
     * @var string $cveCte
     *
     * @Column(name="cve_cte", type="string", length=6, nullable=true)
     */
    public $cveCte;

    /**
     * @var string $cveCns
     *
     * @Column(name="cve_cns", type="string", length=2, nullable=true)
     */
    public $cveCns;

    /**
     * @var string $status
     *
     * @Column(name="status", type="string", length=1, nullable=true)
     */
    public $status;

    /**
     * @var datetime $fIni
     *
     * @Column(name="f_ini", type="datetime", nullable=true)
     */
    public $fIni;

    /**
     * @var datetime $fFin
     *
     * @Column(name="f_fin", type="datetime", nullable=true)
     */
    public $fFin;

    /**
     * @var decimal $total
     *
     * @Column(name="total", type="decimal", nullable=true)
     */
    public $total;

    /**
     * @var string $tipObser
     *
     * @Column(name="tip_obser", type="string", length=3, nullable=true)
     */
    public $tipObser;

    /**
     * @var string $obser
     *
     * @Column(name="obser", type="string", length=60, nullable=true)
     */
    public $obser;

    /**
     * @var string $lat
     *
     * @Column(name="lat", type="string", length=40, nullable=true)
     */
    public $lat;

    /**
     * @var string $lon
     *
     * @Column(name="lon", type="string", length=40, nullable=true)
     */
    public $lon;

    /**
     * @var string $folVta
     *
     * @Column(name="fol_vta", type="string", length=20, nullable=true)
     */
    public $folVta;

    /**
     * Set id
     *
     * @param string $id
     */
    public function setId($id)
    {
        $this->id = $id;
    }

    /**
     * Get id
     *
     * @return string $id
     */
    public function getId()
    {
        return $this->id;
    }

    /**
     * Set folio
     *
     * @param string $folio
     */
    public function setFolio($folio)
    {
        $this->folio = $folio;
    }

    /**
     * Get folio
     *
     * @return string $folio
     */
    public function getFolio()
    {
        return $this->folio;
    }

    /**
     * Set cveVnd
     *
     * @param string $cveVnd
     */
    public function setCveVnd($cveVnd)
    {
        $this->cveVnd = $cveVnd;
    }

    /**
     * Get cveVnd
     *
     * @return string $cveVnd
     */
    public function getCveVnd()
    {
        return $this->cveVnd;
    }

    /**
     * Set cveCte
     *
     * @param string $cveCte
     */
    public function setCveCte($cveCte)
    {
        $this->cveCte = $cveCte;
    }

    /**
     * Get cveCte
     *
     * @return string $cveCte
     */
    public function getCveCte()
    {
        return $this->cveCte;
    }

    /**
     * Set cveCns
     *
     * @param string $cveCns
     */
    public function setCveCns($cveCns)
    {
        $this->cveCns = $cveCns;
    }

    /**
     * Get cveCns
     *
     * @return string $cveCns
     */
    public function getCveCns()
    {
        return $this->cveCns;
    }

    /**
     * Set status
     *
     * @param string $status
     */
    public function setStatus($status)
    {
        $this->status = $status;
    }

    /**
     * Get status
     *
     * @return string $status
     */
    public function getStatus()
    {
        return $this->status;
    }

    /**
     * Set fIni
     *
     * @param datetime $fIni
     */
    public function setFIni($fIni)
    {
        $this->fIni = $fIni;
    }

    /**
     * Get fIni
     *
     * @return datetime $fIni
     */
    public function getFIni()
    {
        return $this->fIni;
    }

    /**
     * Set fFin
     *
     * @param datetime $fFin
     */
    public function setFFin($fFin)
    {
        $this->fFin = $fFin;
    }

    /**
     * Get fFin
     *
     * @return datetime $fFin
     */
    public function getFFin()
    {
        return $this->fFin;
    }

    /**
     * Set total
     *
     * @param decimal $total
     */
    public function setTotal($total)
    {
        $this->total = $total;
    }

    /**
     * Get total
     *
     * @return decimal $total
     */
    public function getTotal()
    {
        return $this->total;
    }

    /**
     * Set tipObser
     *
     * @param string $tipObser
     */
    public function setTipObser($tipObser)
    {
        $this->tipObser = $tipObser;
    }

    /**
     * Get tipObser
     *
     * @return string $tipObser
     */
    public function getTipObser()
    {
        return $this->tipObser;
    }

    /**
     * Set obser
     *
     * @param string $obser
     */
    public function setObser($obser)
    {
        $this->obser = $obser;
    }

    /**
     * Get obser
     *
     * @return string $obser
     */
    public function getObser()
    {
        return $this->obser;
    }

    /**
     * Set lat
     *
     * @param string $lat
     */
    public function setLat($lat)
    {
        $this->lat = $lat;
    }

    /**
     * Get lat
     *
     * @return string $lat
     */
    public function getLat()
    {
        return $this->lat;
    }

    /**
     * Set lon
     *
     * @param string $lon
     */
    public function setLon($lon)
    {
        $this->lon = $lon;
    }

    /**
     * Get lon
     *
     * @return string $lon
     */
    public function getLon()
    {
        return $this->lon;
    }
    
    /**
     * Set folVta
     *
     * @param string $folVta
     */
    public function setFolVta($folVta)
    {
    	$this->folVta = $folVta;
    }
    
    /**
     * Get folVta
     *
     * @return string $folVta
     */
    public function getFolVta()
    {
    	return $this->folVta;
    }
}