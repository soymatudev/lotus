<?php

namespace Admi;

/**
 * MaComis
 *
 * @Table(name="ma_comis")
 * @Entity
 */
class MaComis
{
    public function getASClassName()
    {
        return 'Admi.MaComis';
    }

    /**
     * @var string $numPer
     *
     * @Column(name="num_per", type="string", length=5, nullable=false)
     * @Id
     */
    public $numPer;

    /**
     * @var string $cveVnd
     *
     * @Column(name="cve_vnd", type="string", length=4, nullable=false)
     * @Id
     */
    public $cveVnd;

    /**
     * @var string $folio
     *
     * @Column(name="folio", type="string", length=9, nullable=false)
     * @Id
     */
    public $folio;

    /**
     * @var string $cveZon
     *
     * @Column(name="cve_zon", type="string", length=4, nullable=true)
     */
    public $cveZon;

    /**
     * @var string $cveCte
     *
     * @Column(name="cve_cte", type="string", length=6, nullable=true)
     */
    public $cveCte;

    /**
     * @var date $fFactur
     *
     * @Column(name="f_factur", type="date", nullable=true)
     */
    public $fFactur;

    /**
     * @var decimal $totVta
     *
     * @Column(name="tot_vta", type="decimal", nullable=true)
     */
    public $totVta;

    /**
     * @var string $tipPag
     *
     * @Column(name="tip_pag", type="string", length=2, nullable=true)
     */
    public $tipPag;

    /**
     * @var date $fPago
     *
     * @Column(name="f_pago", type="date", nullable=true)
     */
    public $fPago;

    /**
     * @var date $fDepos
     *
     * @Column(name="f_depos", type="date", nullable=true)
     */
    public $fDepos;

    /**
     * @var decimal $totPag
     *
     * @Column(name="tot_pag", type="decimal", nullable=true)
     */
    public $totPag;

    /**
     * @var decimal $pagPen
     *
     * @Column(name="pag_pen", type="decimal", nullable=true)
     */
    public $pagPen;

    /**
     * @var decimal $porPag
     *
     * @Column(name="por_pag", type="decimal", nullable=true)
     */
    public $porPag;

    /**
     * @var decimal $porCom
     *
     * @Column(name="por_com", type="decimal", nullable=true)
     */
    public $porCom;

    /**
     * @var decimal $comisi
     *
     * @Column(name="comisi", type="decimal", nullable=true)
     */
    public $comisi;

    /**
     * @var decimal $subVta
     *
     * @Column(name="sub_vta", type="decimal", nullable=true)
     */
    public $subVta;

    /**
     * @var decimal $cosVta
     *
     * @Column(name="cos_vta", type="decimal", nullable=true)
     */
    public $cosVta;


    /**
     * Set numPer
     *
     * @param string $numPer
     */
    public function setNumPer($numPer)
    {
        $this->numPer = $numPer;
    }

    /**
     * Get numPer
     *
     * @return string $numPer
     */
    public function getNumPer()
    {
        return $this->numPer;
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
     * Set cveZon
     *
     * @param string $cveZon
     */
    public function setCveZon($cveZon)
    {
        $this->cveZon = $cveZon;
    }

    /**
     * Get cveZon
     *
     * @return string $cveZon
     */
    public function getCveZon()
    {
        return $this->cveZon;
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
     * Set fFactur
     *
     * @param date $fFactur
     */
    public function setFFactur($fFactur)
    {
        $this->fFactur = $fFactur;
    }

    /**
     * Get fFactur
     *
     * @return date $fFactur
     */
    public function getFFactur()
    {
        return $this->fFactur;
    }

    /**
     * Set totVta
     *
     * @param decimal $totVta
     */
    public function setTotVta($totVta)
    {
        $this->totVta = $totVta;
    }

    /**
     * Get totVta
     *
     * @return decimal $totVta
     */
    public function getTotVta()
    {
        return $this->totVta;
    }

    /**
     * Set tipPag
     *
     * @param string $tipPag
     */
    public function setTipPag($tipPag)
    {
        $this->tipPag = $tipPag;
    }

    /**
     * Get tipPag
     *
     * @return string $tipPag
     */
    public function getTipPag()
    {
        return $this->tipPag;
    }

    /**
     * Set fPago
     *
     * @param date $fPago
     */
    public function setFPago($fPago)
    {
        $this->fPago = $fPago;
    }

    /**
     * Get fPago
     *
     * @return date $fPago
     */
    public function getFPago()
    {
        return $this->fPago;
    }

    /**
     * Set fDepos
     *
     * @param date $fDepos
     */
    public function setFDepos($fDepos)
    {
        $this->fDepos = $fDepos;
    }

    /**
     * Get fDepos
     *
     * @return date $fDepos
     */
    public function getFDepos()
    {
        return $this->fDepos;
    }

    /**
     * Set totPag
     *
     * @param decimal $totPag
     */
    public function setTotPag($totPag)
    {
        $this->totPag = $totPag;
    }

    /**
     * Get totPag
     *
     * @return decimal $totPag
     */
    public function getTotPag()
    {
        return $this->totPag;
    }

    /**
     * Set pagPen
     *
     * @param decimal $pagPen
     */
    public function setPagPen($pagPen)
    {
        $this->pagPen = $pagPen;
    }

    /**
     * Get pagPen
     *
     * @return decimal $pagPen
     */
    public function getPagPen()
    {
        return $this->pagPen;
    }

    /**
     * Set porPag
     *
     * @param decimal $porPag
     */
    public function setPorPag($porPag)
    {
        $this->porPag = $porPag;
    }

    /**
     * Get porPag
     *
     * @return decimal $porPag
     */
    public function getPorPag()
    {
        return $this->porPag;
    }

    /**
     * Set porCom
     *
     * @param decimal $porCom
     */
    public function setPorCom($porCom)
    {
        $this->porCom = $porCom;
    }

    /**
     * Get porCom
     *
     * @return decimal $porCom
     */
    public function getPorCom()
    {
        return $this->porCom;
    }

    /**
     * Set comisi
     *
     * @param decimal $comisi
     */
    public function setComisi($comisi)
    {
        $this->comisi = $comisi;
    }

    /**
     * Get comisi
     *
     * @return decimal $comisi
     */
    public function getComisi()
    {
        return $this->comisi;
    }

    /**
     * Set subVta
     *
     * @param decimal $subVta
     */
    public function setSubVta($subVta)
    {
        $this->subVta = $subVta;
    }

    /**
     * Get subVta
     *
     * @return decimal $subVta
     */
    public function getSubVta()
    {
        return $this->subVta;
    }

    /**
     * Set cosVta
     *
     * @param decimal $cosVta
     */
    public function setCosVta($cosVta)
    {
        $this->cosVta = $cosVta;
    }

    /**
     * Get cosVta
     *
     * @return decimal $cosVta
     */
    public function getCosVta()
    {
        return $this->cosVta;
    }
}